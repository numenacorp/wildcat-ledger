"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const ActivateUser_service_1 = require("./commands/ActivateUser.service");
const DeleteUser_service_1 = require("./commands/DeleteUser.service");
const EditUser_service_1 = require("./commands/EditUser.service");
const InactivateUser_service_1 = require("./commands/InactivateUser.service");
const GetUser_service_1 = require("./queries/GetUser.service");
const PurgeUserAbilityCache_subscriber_1 = require("./subscribers/PurgeUserAbilityCache.subscriber");
const SyncTenantUserDeleted_subscriber_1 = require("./subscribers/SyncTenantUserDeleted.subscriber");
const SyncTenantUserSaved_subscriber_1 = require("./subscribers/SyncTenantUserSaved.subscriber");
const SyncSystemSendInvite_subscriber_1 = require("./subscribers/SyncSystemSendInvite.subscriber");
const SyncTenantAcceptInvite_subscriber_1 = require("./subscribers/SyncTenantAcceptInvite.subscriber");
const Users_controller_1 = require("./Users.controller");
const InviteUser_model_1 = require("./models/InviteUser.model");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const Users_application_1 = require("./Users.application");
const GetUsers_service_1 = require("./queries/GetUsers.service");
const AcceptInviteUser_service_1 = require("./commands/AcceptInviteUser.service");
const InviteUser_service_1 = require("./commands/InviteUser.service");
const UserTenant_model_1 = require("../System/models/UserTenant.model");
const UsersInvite_controller_1 = require("./UsersInvite.controller");
const UsersInvitePublic_controller_1 = require("./UsersInvitePublic.controller");
const SystemModels_module_1 = require("../System/SystemModels/SystemModels.module");
const Users_constants_1 = require("./Users.constants");
const InviteSendMailNotification_subscriber_1 = require("./subscribers/InviteSendMailNotification.subscriber");
const SendInviteUserMail_processor_1 = require("./processors/SendInviteUserMail.processor");
const SendInviteUsersMailMessage_service_1 = require("./commands/SendInviteUsersMailMessage.service");
const SendBulkInvites_service_1 = require("./commands/SendBulkInvites.service");
const Mail_module_1 = require("../Mail/Mail.module");
const models = [(0, SystemModels_module_1.InjectSystemModel)(InviteUser_model_1.UserInvite), (0, SystemModels_module_1.InjectSystemModel)(UserTenant_model_1.UserTenant)];
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            Mail_module_1.MailModule,
            bullmq_1.BullModule.registerQueue({ name: Users_constants_1.SendInviteUserMailQueue }),
            nestjs_1.BullBoardModule.forFeature({
                name: Users_constants_1.SendInviteUserMailQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
        exports: [...models],
        providers: [
            ...models,
            ActivateUser_service_1.ActivateUserService,
            DeleteUser_service_1.DeleteUserService,
            EditUser_service_1.EditUserService,
            InactivateUser_service_1.InactivateUserService,
            GetUser_service_1.GetUserService,
            GetUsers_service_1.GetUsersService,
            AcceptInviteUser_service_1.AcceptInviteUserService,
            InviteUser_service_1.InviteTenantUserService,
            SendBulkInvites_service_1.SendBulkInvitesService,
            PurgeUserAbilityCache_subscriber_1.PurgeUserAbilityCacheSubscriber,
            SyncTenantUserDeleted_subscriber_1.SyncTenantUserDeleteSubscriber,
            SyncTenantUserSaved_subscriber_1.SyncTenantUserMutateSubscriber,
            SyncSystemSendInvite_subscriber_1.SyncSystemSendInviteSubscriber,
            SyncTenantAcceptInvite_subscriber_1.SyncTenantAcceptInviteSubscriber,
            InviteSendMailNotification_subscriber_1.default,
            SendInviteUserMail_processor_1.SendInviteUserMailProcessor,
            SendInviteUsersMailMessage_service_1.SendInviteUsersMailMessage,
            Users_application_1.UsersApplication,
        ],
        controllers: [
            Users_controller_1.UsersController,
            UsersInvite_controller_1.UsersInviteController,
            UsersInvitePublic_controller_1.UsersInvitePublicController,
        ],
    })
], UsersModule);
//# sourceMappingURL=Users.module.js.map