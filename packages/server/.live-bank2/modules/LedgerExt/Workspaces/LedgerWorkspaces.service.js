"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerWorkspacesService = void 0;
const knex_1 = require("knex");
const bullmq_1 = require("bullmq");
const bullmq_2 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const event_emitter_1 = require("@nestjs/event-emitter");
const nestjs_cls_1 = require("nestjs-cls");
const common_2 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const events_1 = require("../../../common/events/events");
const SystemDB_constants_1 = require("../../System/SystemDB/SystemDB.constants");
const Tenant_repository_1 = require("../../System/repositories/Tenant.repository");
const Organization_utils_1 = require("../../Organization/Organization.utils");
const Organization_types_1 = require("../../Organization/Organization.types");
const DeleteWorkspaceJob_service_1 = require("../../ee/Workspaces/commands/DeleteWorkspaceJob.service");
const ExtServiceLocator_service_1 = require("../common/ExtServiceLocator.service");
const timestamps_1 = require("../common/timestamps");
const fiscalYear_1 = require("./fiscalYear");
const dbErrors_1 = require("../common/dbErrors");
const chart_1 = require("../Accounts/chart");
const ProvisionWorkspace_service_1 = require("./ProvisionWorkspace.service");
const LedgerWorkspaces_constants_1 = require("./LedgerWorkspaces.constants");
const TABLE = 'ext_workspaces';
const UNIQUE_INDEX = 'ext_workspaces_live_unique';
const POLL_INTERVAL_MS = 250;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let LedgerWorkspacesService = class LedgerWorkspacesService {
    constructor(systemKnex, buildQueue, cls, configService, eventEmitter, locator, provisioner) {
        this.systemKnex = systemKnex;
        this.buildQueue = buildQueue;
        this.cls = cls;
        this.configService = configService;
        this.eventEmitter = eventEmitter;
        this.locator = locator;
        this.provisioner = provisioner;
    }
    async create(userId, dto) {
        let row = await this.findRow(userId, { externalId: dto.externalId });
        let created = false;
        if (!row) {
            if (dto.accounts)
                (0, chart_1.validateChart)(dto.accounts);
            try {
                row = await this.insert(userId, dto);
                created = true;
            }
            catch (error) {
                if (!(0, dbErrors_1.isDuplicateKey)(error, UNIQUE_INDEX))
                    throw error;
                row = await this.findRow(userId, { externalId: dto.externalId });
                if (!row)
                    throw error;
            }
        }
        row = await this.advance(row, this.buildWaitMs);
        return { workspace: await this.toWorkspace(row), created };
    }
    async list(userId, filter) {
        const page = Math.max(1, Number(filter.page) || 1);
        const pageSize = Math.min(Math.max(1, Number(filter.pageSize) || 50), 200);
        const scope = () => {
            const query = this.systemKnex(TABLE).where({
                ownerUserId: userId,
                live: 1,
            });
            if (filter.externalId !== undefined) {
                query.where({ externalId: filter.externalId });
            }
            return query;
        };
        const [{ total }] = await scope().count({ total: '*' });
        const rows = await scope()
            .orderBy('id', 'asc')
            .limit(pageSize)
            .offset((page - 1) * pageSize);
        return {
            data: await Promise.all(rows.map((row) => this.toWorkspace(row))),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    async get(userId, workspaceId) {
        return this.toWorkspace(await this.getRowOrThrow(userId, workspaceId));
    }
    async update(userId, workspaceId, dto) {
        const row = await this.getRowOrThrow(userId, workspaceId);
        const changes = {};
        if (dto.booksStartOn !== undefined) {
            changes.booksStartOn = (0, timestamps_1.toPlainDate)(dto.booksStartOn);
        }
        if (dto.reportingBasis !== undefined) {
            changes.reportingBasis = dto.reportingBasis;
        }
        if (Object.keys(changes).length > 0) {
            await this.systemKnex(TABLE)
                .where({ id: row.id })
                .update({ ...changes, updatedAt: this.systemKnex.fn.now() });
        }
        if (dto.fiscalYearStartMonth !== undefined) {
            await this.systemKnex('tenants_metadata')
                .where({ tenantId: row.tenantId })
                .update({ fiscalYear: (0, fiscalYear_1.fiscalMonthName)(dto.fiscalYearStartMonth) });
        }
        return this.get(userId, workspaceId);
    }
    async inactivate(userId, workspaceId) {
        const row = await this.getRowOrThrow(userId, workspaceId);
        if (!row.inactiveAt) {
            await this.systemKnex.transaction(async (trx) => {
                await trx('tenants')
                    .where({ id: row.tenantId })
                    .update({ isInactive: true });
                await trx(TABLE).where({ id: row.id }).update({
                    inactiveAt: new Date().toISOString(),
                    updatedAt: trx.fn.now(),
                });
            });
        }
        return this.get(userId, workspaceId);
    }
    async activate(userId, workspaceId) {
        const row = await this.getRowOrThrow(userId, workspaceId);
        await this.systemKnex.transaction(async (trx) => {
            await trx('tenants')
                .where({ id: row.tenantId })
                .update({ isInactive: false });
            await trx(TABLE)
                .where({ id: row.id })
                .update({ inactiveAt: null, updatedAt: trx.fn.now() });
        });
        return this.get(userId, workspaceId);
    }
    async delete(userId, workspaceId) {
        const row = await this.getRowOrThrow(userId, workspaceId);
        const tenant = await this.systemKnex('tenants')
            .where({ id: row.tenantId })
            .first();
        await this.systemKnex(TABLE)
            .where({ id: row.id })
            .update({ live: null, updatedAt: this.systemKnex.fn.now() });
        const deleteJob = await this.locator.resolve(DeleteWorkspaceJob_service_1.DeleteWorkspaceJobService);
        await deleteJob.initiateDelete(userId, tenant.organizationId);
    }
    async requireUsable(organizationId) {
        const row = await this.systemKnex(TABLE)
            .join('tenants', 'tenants.id', `${TABLE}.tenantId`)
            .where('tenants.organizationId', organizationId)
            .where(`${TABLE}.live`, 1)
            .select(`${TABLE}.*`)
            .first();
        if (!row) {
            throw new ServiceError_1.ServiceError(LedgerWorkspaces_constants_1.WORKSPACE_ERRORS.WORKSPACE_NOT_FOUND, 'The workspace was not found.', undefined, common_2.HttpStatus.NOT_FOUND);
        }
        if (row.inactiveAt) {
            throw new ServiceError_1.ServiceError(LedgerWorkspaces_constants_1.WORKSPACE_ERRORS.WORKSPACE_INACTIVE, 'The workspace is inactive.', undefined, common_2.HttpStatus.NOT_FOUND);
        }
        if (row.status !== LedgerWorkspaces_constants_1.WorkspaceStatus.Ready) {
            throw new ServiceError_1.ServiceError(LedgerWorkspaces_constants_1.WORKSPACE_ERRORS.WORKSPACE_NOT_READY, 'The workspace is still being set up.', undefined, common_2.HttpStatus.CONFLICT);
        }
    }
    async findByOrganization(organizationId) {
        const row = await this.systemKnex(TABLE)
            .join('tenants', 'tenants.id', `${TABLE}.tenantId`)
            .leftJoin('tenants_metadata', 'tenants_metadata.tenantId', 'tenants.id')
            .where('tenants.organizationId', organizationId)
            .where(`${TABLE}.live`, 1)
            .select(`${TABLE}.id`, `${TABLE}.reportingBasis`, `${TABLE}.booksStartOn`, 'tenants_metadata.timezone', 'tenants_metadata.baseCurrency', 'tenants_metadata.fiscalYear')
            .first();
        if (!row)
            return null;
        const { fiscalYear, ...workspace } = row;
        return { ...workspace, fiscalYearStartMonth: (0, fiscalYear_1.fiscalMonthOf)(fiscalYear) };
    }
    async setReportingBasis(organizationId, reportingBasis) {
        const workspace = await this.findByOrganization(organizationId);
        if (!workspace)
            return;
        await this.systemKnex(TABLE)
            .where({ id: workspace.id })
            .update({ reportingBasis, updatedAt: this.systemKnex.fn.now() });
    }
    get buildWaitMs() {
        const configured = Number(process.env.LEDGER_WORKSPACE_BUILD_WAIT_MS);
        return Number.isFinite(configured) && configured >= 0
            ? configured
            : LedgerWorkspaces_constants_1.DEFAULT_BUILD_WAIT_MS;
    }
    async insert(userId, dto) {
        const tenants = await this.locator.resolve(Tenant_repository_1.TenantRepository);
        const buildDto = this.toBuildDto(dto);
        const row = await this.systemKnex.transaction(async (trx) => {
            const tenant = await tenants.createWithUniqueOrgId(undefined, trx);
            await trx('user_tenants').insert({
                userId,
                tenantId: tenant.id,
                role: 'owner',
                createdAt: trx.fn.now(),
                updatedAt: trx.fn.now(),
            });
            await tenants.saveMetadata(tenant.id, buildDto, trx);
            const [id] = await trx(TABLE).insert({
                tenantId: tenant.id,
                ownerUserId: userId,
                externalId: dto.externalId,
                live: 1,
                status: LedgerWorkspaces_constants_1.WorkspaceStatus.Building,
                reportingBasis: dto.reportingBasis ?? LedgerWorkspaces_constants_1.ReportingBasis.Accrual,
                booksStartOn: dto.booksStartOn ? (0, timestamps_1.toPlainDate)(dto.booksStartOn) : null,
                pendingAccounts: dto.accounts ? JSON.stringify(dto.accounts) : null,
                createdAt: trx.fn.now(),
                updatedAt: trx.fn.now(),
            });
            return trx(TABLE).where({ id }).first();
        });
        const tenant = await this.systemKnex('tenants')
            .where({ id: row.tenantId })
            .first();
        await this.eventEmitter.emitAsync(events_1.events.workspace.created, {
            tenantId: tenant.id,
            organizationId: tenant.organizationId,
            userId,
            buildDTO: buildDto,
        });
        return row;
    }
    async advance(row, waitMs) {
        if (row.status === LedgerWorkspaces_constants_1.WorkspaceStatus.Ready)
            return row;
        const tenant = await this.systemKnex('tenants')
            .where({ id: row.tenantId })
            .first();
        const metadata = await this.systemKnex('tenants_metadata')
            .where({ tenantId: tenant.id })
            .first();
        if (!tenant.builtAt) {
            await this.releaseDeadBuild(row);
            await this.queueBuildOnce(row, tenant, metadata);
            const deadline = Date.now() + waitMs;
            let built = false;
            while (!built) {
                const state = await this.buildState(row.id);
                if (state.builtAt) {
                    built = true;
                }
                else if (state.failedReason) {
                    await this.systemKnex(TABLE).where({ id: row.id }).update({
                        status: LedgerWorkspaces_constants_1.WorkspaceStatus.Failed,
                        buildError: state.failedReason,
                        updatedAt: this.systemKnex.fn.now(),
                    });
                    throw new ServiceError_1.ServiceError(LedgerWorkspaces_constants_1.WORKSPACE_ERRORS.WORKSPACE_BUILD_FAILED, 'The workspace could not be built.', { reason: state.failedReason }, common_2.HttpStatus.INTERNAL_SERVER_ERROR);
                }
                else if (Date.now() >= deadline) {
                    return this.systemKnex(TABLE).where({ id: row.id }).first();
                }
                else {
                    await sleep(POLL_INTERVAL_MS);
                }
            }
        }
        const accounts = row.pendingAccounts
            ? JSON.parse(row.pendingAccounts)
            : null;
        await this.inTenant(tenant.organizationId, row.ownerUserId, () => this.provisioner.provision({
            baseCurrency: metadata.baseCurrency,
            accounts,
        }));
        await this.systemKnex(TABLE).where({ id: row.id }).update({
            status: LedgerWorkspaces_constants_1.WorkspaceStatus.Ready,
            pendingAccounts: null,
            buildError: null,
            updatedAt: this.systemKnex.fn.now(),
        });
        return this.systemKnex(TABLE).where({ id: row.id }).first();
    }
    async queueBuildOnce(row, tenant, metadata) {
        const jobId = `ledger-workspace-${row.id}`;
        const claimed = await this.systemKnex(TABLE)
            .where({ id: row.id })
            .whereNull('buildJobId')
            .update({ buildJobId: jobId });
        if (!claimed)
            return;
        await this.buildQueue.add(Organization_types_1.OrganizationBuildQueueJob, {
            organizationId: tenant.organizationId,
            userId: row.ownerUserId,
            buildDto: {
                name: metadata.name,
                location: metadata.location,
                baseCurrency: metadata.baseCurrency,
                timezone: metadata.timezone,
                fiscalYear: metadata.fiscalYear,
                language: metadata.language,
                dateFormat: metadata.dateFormat,
            },
        }, { jobId });
    }
    async releaseDeadBuild(row) {
        const current = await this.systemKnex(TABLE).where({ id: row.id }).first();
        if (!current?.buildJobId)
            return;
        const job = await this.buildQueue.getJob(current.buildJobId);
        const failed = job ? await job.isFailed() : false;
        if (job && !failed)
            return;
        const tenant = await this.systemKnex('tenants')
            .where({ id: current.tenantId })
            .first();
        if (tenant.builtAt)
            return;
        const released = await this.systemKnex(TABLE)
            .where({ id: row.id, buildJobId: current.buildJobId })
            .update({
            buildJobId: null,
            status: LedgerWorkspaces_constants_1.WorkspaceStatus.Building,
            buildError: null,
            updatedAt: this.systemKnex.fn.now(),
        });
        if (released && job)
            await job.remove();
    }
    async buildState(workspaceRowId) {
        const row = await this.systemKnex(TABLE)
            .join('tenants', 'tenants.id', `${TABLE}.tenantId`)
            .where(`${TABLE}.id`, workspaceRowId)
            .select('tenants.builtAt', `${TABLE}.buildJobId`)
            .first();
        if (row.builtAt)
            return { builtAt: row.builtAt, failedReason: null };
        const job = row.buildJobId
            ? await this.buildQueue.getJob(row.buildJobId)
            : null;
        const failed = job ? await job.isFailed() : false;
        return {
            builtAt: null,
            failedReason: failed ? job.failedReason || 'The build job failed.' : null,
        };
    }
    inTenant(organizationId, userId, work) {
        return this.cls.run(async () => {
            this.cls.set('organizationId', organizationId);
            this.cls.set('userId', userId);
            await this.cls.resolveProxyProviders();
            return work();
        });
    }
    toBuildDto(dto) {
        return (0, Organization_utils_1.transformBuildDto)({
            name: dto.name,
            location: dto.country,
            baseCurrency: dto.baseCurrency,
            timezone: dto.timezone,
            fiscalYear: (0, fiscalYear_1.fiscalMonthName)(dto.fiscalYearStartMonth ?? 1),
            language: 'en',
        });
    }
    findRow(userId, where) {
        return this.systemKnex(TABLE)
            .where({ ownerUserId: userId, live: 1, ...where })
            .first();
    }
    async getRowOrThrow(userId, workspaceId) {
        const row = Number.isInteger(workspaceId)
            ? await this.findRow(userId, { tenantId: workspaceId })
            : null;
        if (!row) {
            throw new ServiceError_1.ServiceError(LedgerWorkspaces_constants_1.WORKSPACE_ERRORS.WORKSPACE_NOT_FOUND, 'The workspace was not found.', undefined, common_2.HttpStatus.NOT_FOUND);
        }
        return row;
    }
    async toWorkspace(row) {
        const tenant = await this.systemKnex('tenants')
            .where({ id: row.tenantId })
            .first();
        const metadata = await this.systemKnex('tenants_metadata')
            .where({ tenantId: row.tenantId })
            .first();
        return {
            id: Number(row.tenantId),
            organizationId: tenant.organizationId,
            externalId: row.externalId,
            name: metadata?.name ?? null,
            country: metadata?.location ?? null,
            baseCurrency: metadata?.baseCurrency ?? null,
            timezone: metadata?.timezone ?? null,
            reportingBasis: row.reportingBasis,
            booksStartOn: row.booksStartOn ?? null,
            fiscalYearStartMonth: (0, fiscalYear_1.fiscalMonthOf)(metadata?.fiscalYear),
            inactiveAt: row.inactiveAt ?? null,
            status: row.status,
        };
    }
};
exports.LedgerWorkspacesService = LedgerWorkspacesService;
exports.LedgerWorkspacesService = LedgerWorkspacesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SystemDB_constants_1.SystemKnexConnection)),
    __param(1, (0, bullmq_2.InjectQueue)(Organization_types_1.OrganizationBuildQueue)),
    __metadata("design:paramtypes", [Function, bullmq_1.Queue,
        nestjs_cls_1.ClsService,
        config_1.ConfigService,
        event_emitter_1.EventEmitter2,
        ExtServiceLocator_service_1.ExtServiceLocator,
        ProvisionWorkspace_service_1.ProvisionWorkspaceService])
], LedgerWorkspacesService);
//# sourceMappingURL=LedgerWorkspaces.service.js.map