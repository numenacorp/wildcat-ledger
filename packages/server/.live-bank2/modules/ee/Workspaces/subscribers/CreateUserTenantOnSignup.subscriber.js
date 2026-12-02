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
exports.CreateUserTenantOnSignupSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../../common/events/events");
const UserTenant_model_1 = require("../../../System/models/UserTenant.model");
let CreateUserTenantOnSignupSubscriber = class CreateUserTenantOnSignupSubscriber {
    constructor(userTenantModel) {
        this.userTenantModel = userTenantModel;
    }
    async handleSignUp({ user, tenant, }) {
        await this.userTenantModel.query().insert({
            userId: user.id,
            tenantId: tenant.id,
            role: 'owner',
        });
    }
};
exports.CreateUserTenantOnSignupSubscriber = CreateUserTenantOnSignupSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.auth.signUp),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CreateUserTenantOnSignupSubscriber.prototype, "handleSignUp", null);
exports.CreateUserTenantOnSignupSubscriber = CreateUserTenantOnSignupSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(UserTenant_model_1.UserTenant.name)),
    __metadata("design:paramtypes", [Object])
], CreateUserTenantOnSignupSubscriber);
//# sourceMappingURL=CreateUserTenantOnSignup.subscriber.js.map