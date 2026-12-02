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
exports.AcceptInviteUserService = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const event_emitter_1 = require("@nestjs/event-emitter");
const nestjs_cls_1 = require("nestjs-cls");
const knex_1 = require("knex");
const SystemUser_1 = require("../../System/models/SystemUser");
const UserTenant_model_1 = require("../../System/models/UserTenant.model");
const events_1 = require("../../../common/events/events");
const Auth_utils_1 = require("../../Auth/Auth.utils");
const TenantModel_1 = require("../../System/models/TenantModel");
const SystemDB_constants_1 = require("../../System/SystemDB/SystemDB.constants");
const ServiceError_1 = require("../../Items/ServiceError");
const Users_constants_1 = require("../Users.constants");
const InviteUser_model_1 = require("../models/InviteUser.model");
let AcceptInviteUserService = class AcceptInviteUserService {
    constructor(systemUserModel, tenantModel, userTenantModel, userInviteModel, eventEmitter, cls, systemKnex) {
        this.systemUserModel = systemUserModel;
        this.tenantModel = tenantModel;
        this.userTenantModel = userTenantModel;
        this.userInviteModel = userInviteModel;
        this.eventEmitter = eventEmitter;
        this.cls = cls;
        this.systemKnex = systemKnex;
        this.getInviteTokenOrThrowError = async (token, trx) => {
            const inviteToken = await this.userInviteModel
                .query(trx)
                .modify('notExpired')
                .findOne('token', token);
            if (!inviteToken) {
                throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.INVITE_TOKEN_INVALID);
            }
            return inviteToken;
        };
        this.validateUserPhoneNumberNotExists = async (phoneNumber) => {
            const foundUser = await SystemUser_1.SystemUser.query().findOne({ phoneNumber });
            if (foundUser) {
                throw new ServiceError_1.ServiceError(Users_constants_1.ERRORS.PHONE_NUMBER_EXISTS);
            }
        };
        this.clearInviteTokensByUserId = async (userId, trx) => {
            await this.userInviteModel.query(trx).where('user_id', userId).delete();
        };
    }
    async acceptInvite(token, inviteUserDTO) {
        const hashedPassword = await (0, Auth_utils_1.hashPassword)(inviteUserDTO.password);
        const { systemUser, tenant, inviteToken } = await this.systemKnex.transaction(async (trx) => {
            const inviteToken = await this.getInviteTokenOrThrowError(token, trx);
            const systemUser = await this.systemUserModel
                .query(trx)
                .updateAndFetchById(inviteToken.userId, {
                ...inviteUserDTO,
                inviteAcceptedAt: moment().format('YYYY-MM-DD'),
                password: hashedPassword,
            });
            await this.clearInviteTokensByUserId(inviteToken.userId, trx);
            const tenant = await this.tenantModel
                .query(trx)
                .findById(inviteToken.tenantId);
            await this.userTenantModel.query(trx).insert({
                userId: systemUser.id,
                tenantId: inviteToken.tenantId,
                role: 'member',
            });
            return { systemUser, tenant, inviteToken };
        });
        this.cls.set('userId', systemUser.id);
        this.cls.set('organizationId', tenant.organizationId);
        await this.eventEmitter.emitAsync(events_1.events.inviteUser.acceptInvite, {
            inviteToken,
            user: systemUser,
            inviteUserDTO,
        });
    }
    async checkInvite(token) {
        const inviteToken = await this.getInviteTokenOrThrowError(token);
        const tenant = await this.tenantModel
            .query()
            .findById(inviteToken.tenantId)
            .withGraphFetched('metadata');
        await this.eventEmitter.emitAsync(events_1.events.inviteUser.checkInvite, {
            inviteToken,
            tenant,
        });
        const result = {
            inviteToken: {
                email: inviteToken.email,
                token: inviteToken.token,
                createdAt: inviteToken.createdAt,
            },
            orgName: tenant.metadata.name,
        };
        return result;
    }
};
exports.AcceptInviteUserService = AcceptInviteUserService;
exports.AcceptInviteUserService = AcceptInviteUserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __param(1, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __param(2, (0, common_1.Inject)(UserTenant_model_1.UserTenant.name)),
    __param(3, (0, common_1.Inject)(InviteUser_model_1.UserInvite.name)),
    __param(6, (0, common_1.Inject)(SystemDB_constants_1.SystemKnexConnection)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, event_emitter_1.EventEmitter2,
        nestjs_cls_1.ClsService, Function])
], AcceptInviteUserService);
//# sourceMappingURL=AcceptInviteUser.service.js.map