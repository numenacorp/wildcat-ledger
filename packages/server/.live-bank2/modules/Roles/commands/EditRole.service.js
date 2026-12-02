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
exports.EditRoleService = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const common_1 = require("@nestjs/common");
const Role_model_1 = require("../models/Role.model");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const utils_1 = require("../utils");
let EditRoleService = class EditRoleService {
    constructor(uow, eventPublisher, roleModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.roleModel = roleModel;
    }
    async editRole(roleId, editRoleDTO) {
        (0, utils_1.validateInvalidPermissions)(editRoleDTO.permissions);
        const oldRole = await this.roleModel().query().findById(roleId);
        const permissions = editRoleDTO.permissions.map((perm) => ({
            id: perm.permissionId,
            subject: perm.subject,
            ability: perm.ability,
            value: perm.value,
        }));
        return this.uow.withTransaction(async (trx) => {
            const role = await this.roleModel().query(trx).upsertGraph({
                id: roleId,
                name: editRoleDTO.roleName,
                description: editRoleDTO.roleDescription,
                permissions,
            });
            await this.eventPublisher.emitAsync(events_1.events.roles.onEdited, {
                editRoleDTO,
                oldRole,
                role,
                trx,
            });
            return role;
        });
    }
};
exports.EditRoleService = EditRoleService;
exports.EditRoleService = EditRoleService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Role_model_1.Role.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function])
], EditRoleService);
//# sourceMappingURL=EditRole.service.js.map