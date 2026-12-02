"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationModule = void 0;
const common_1 = require("@nestjs/common");
const GetCurrentOrganization_service_1 = require("./queries/GetCurrentOrganization.service");
const BuildOrganization_service_1 = require("./commands/BuildOrganization.service");
const UpdateOrganization_service_1 = require("./commands/UpdateOrganization.service");
const Organization_controller_1 = require("./Organization.controller");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const Organization_types_1 = require("./Organization.types");
const OrganizationBuild_processor_1 = require("./processors/OrganizationBuild.processor");
const CommandOrganizationValidators_service_1 = require("./commands/CommandOrganizationValidators.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const TenantDBManager_module_1 = require("../TenantDBManager/TenantDBManager.module");
const OrganizationBaseCurrencyLocking_service_1 = require("./Organization/OrganizationBaseCurrencyLocking.service");
const SyncSystemUserToTenant_service_1 = require("./commands/SyncSystemUserToTenant.service");
const SyncSystemUserToTenant_subscriber_1 = require("./subscribers/SyncSystemUserToTenant.subscriber");
const GetBuildOrganizationJob_service_1 = require("./commands/GetBuildOrganizationJob.service");
const Attachment_module_1 = require("../Attachments/Attachment.module");
const Transformer_module_1 = require("../Transformer/Transformer.module");
const Socket_module_1 = require("../Socket/Socket.module");
const OrganizationBuilt_subscriber_1 = require("./subscribers/OrganizationBuilt.subscriber");
let OrganizationModule = class OrganizationModule {
};
exports.OrganizationModule = OrganizationModule;
exports.OrganizationModule = OrganizationModule = __decorate([
    (0, common_1.Module)({
        providers: [
            GetCurrentOrganization_service_1.GetCurrentOrganizationService,
            BuildOrganization_service_1.BuildOrganizationService,
            UpdateOrganization_service_1.UpdateOrganizationService,
            OrganizationBuild_processor_1.OrganizationBuildProcessor,
            CommandOrganizationValidators_service_1.CommandOrganizationValidators,
            OrganizationBaseCurrencyLocking_service_1.OrganizationBaseCurrencyLocking,
            SyncSystemUserToTenant_service_1.SyncSystemUserToTenantService,
            SyncSystemUserToTenant_subscriber_1.SyncSystemUserToTenantSubscriber,
            GetBuildOrganizationJob_service_1.GetBuildOrganizationBuildJob,
            OrganizationBuilt_subscriber_1.OrganizationBuiltSubscriber,
        ],
        imports: [
            Tenancy_module_1.TenancyModule,
            bullmq_1.BullModule.registerQueue({ name: Organization_types_1.OrganizationBuildQueue }),
            nestjs_1.BullBoardModule.forFeature({
                name: Organization_types_1.OrganizationBuildQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
            TenantDBManager_module_1.TenantDBManagerModule,
            Attachment_module_1.AttachmentsModule,
            Transformer_module_1.TransformerModule,
            Socket_module_1.SocketModule,
        ],
        controllers: [Organization_controller_1.OrganizationController],
        exports: [BuildOrganization_service_1.BuildOrganizationService],
    })
], OrganizationModule);
//# sourceMappingURL=Organization.module.js.map