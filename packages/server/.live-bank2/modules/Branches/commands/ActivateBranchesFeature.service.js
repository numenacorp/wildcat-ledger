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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivateBranches = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const event_emitter_1 = require("@nestjs/event-emitter");
const constants_1 = require("../constants");
const CreateBranch_service_1 = require("./CreateBranch.service");
const BranchesSettings_1 = require("../BranchesSettings");
const ServiceError_1 = require("../../Items/ServiceError");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
let ActivateBranches = class ActivateBranches {
    constructor(uow, eventPublisher, createBranch, branchesSettings, i18n) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.createBranch = createBranch;
        this.branchesSettings = branchesSettings;
        this.i18n = i18n;
        this.throwIfMultiBranchesActivated = (isActivated) => {
            if (isActivated) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.MUTLI_BRANCHES_ALREADY_ACTIVATED);
            }
        };
        this.createInitialBranch = () => {
            return this.createBranch.createBranch({
                name: this.i18n.t('branches.head_branch'),
                code: '10001',
                primary: true,
            });
        };
        this.activateBranches = async () => {
            const isActivated = await this.branchesSettings.isMultiBranchesActive();
            this.throwIfMultiBranchesActivated(isActivated);
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.branch.onActivate, {
                    trx,
                });
                const primaryBranch = await this.createInitialBranch();
                await this.branchesSettings.markMultiBranchesAsActivated();
                await this.eventPublisher.emitAsync(events_1.events.branch.onActivated, {
                    primaryBranch,
                    trx,
                });
            });
        };
    }
};
exports.ActivateBranches = ActivateBranches;
exports.ActivateBranches = ActivateBranches = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        CreateBranch_service_1.CreateBranchService,
        BranchesSettings_1.BranchesSettingsService,
        nestjs_i18n_1.I18nService])
], ActivateBranches);
//# sourceMappingURL=ActivateBranchesFeature.service.js.map