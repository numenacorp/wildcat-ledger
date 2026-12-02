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
exports.TenantRepository = void 0;
const common_1 = require("@nestjs/common");
const knex_1 = require("knex");
const uniqid = require("uniqid");
const moment = require("moment");
const TenantRepository_1 = require("../../../common/repository/TenantRepository");
const SystemDB_constants_1 = require("../SystemDB/SystemDB.constants");
const TenantModel_1 = require("../models/TenantModel");
const config_1 = require("@nestjs/config");
const TenantMetadataModel_1 = require("../models/TenantMetadataModel");
let TenantRepository = class TenantRepository extends TenantRepository_1.TenantRepository {
    constructor(configService, tenantDBKnex, tenantMetadataModel) {
        super();
        this.configService = configService;
        this.tenantDBKnex = tenantDBKnex;
        this.tenantMetadataModel = tenantMetadataModel;
    }
    get model() {
        return TenantModel_1.TenantModel.bindKnex(this.tenantDBKnex);
    }
    createWithUniqueOrgId(uniqId, trx) {
        const organizationId = uniqid() || uniqId;
        const query = this.model.query(trx);
        return query.insert({ organizationId });
    }
    markAsSeeded() {
        const seededAt = moment().toMySqlDateTime();
        return this.model.query().update({ seededAt });
    }
    markAsInitialized() {
        const initializedAt = moment().toMySqlDateTime();
        return this.model.query().update({ initializedAt });
    }
    markAsBuilt() {
        const builtAt = moment().toMySqlDateTime();
        return this.model.query().update({ builtAt });
    }
    markAsBuilding(buildJobId) {
        return this.model.query().update({ buildJobId });
    }
    markAsBuildCompleted() {
        return this.model.query().update({ buildJobId: null });
    }
    markAsUpgrading(tenantId, upgradeJobId) {
        return this.model.query().update({ upgradeJobId }).where({ id: tenantId });
    }
    markAsUpgraded(tenantId) {
        return this.model
            .query()
            .update({ upgradeJobId: null })
            .where({ id: tenantId });
    }
    async saveMetadata(tenantId, metadata, trx) {
        const foundMetadata = await this.tenantMetadataModel
            .query(trx)
            .findOne({ tenantId });
        const updateOrInsert = foundMetadata ? 'patch' : 'insert';
        return this.tenantMetadataModel
            .query(trx)[updateOrInsert]({
            tenantId,
            ...metadata,
        })
            .where({ tenantId });
    }
    flagTenantDBBatch() {
        return this.model.query().update({
            databaseBatch: this.configService.get('databaseBatch'),
        });
    }
};
exports.TenantRepository = TenantRepository;
exports.TenantRepository = TenantRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(SystemDB_constants_1.SystemKnexConnection)),
    __param(2, (0, common_1.Inject)(TenantMetadataModel_1.TenantMetadata.name)),
    __metadata("design:paramtypes", [config_1.ConfigService, Function, Object])
], TenantRepository);
//# sourceMappingURL=Tenant.repository.js.map