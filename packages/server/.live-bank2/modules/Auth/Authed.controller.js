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
exports.AuthedController = void 0;
const swagger_1 = require("@nestjs/swagger");
const GetAuthedAccount_service_1 = require("./queries/GetAuthedAccount.service");
const common_1 = require("@nestjs/common");
const throttler_1 = require("@nestjs/throttler");
const TenancyGlobal_guard_1 = require("../Tenancy/TenancyGlobal.guard");
const AuthApplication_sevice_1 = require("./AuthApplication.sevice");
const EnsureUserVerified_guard_1 = require("./guards/EnsureUserVerified.guard");
const AuthedAccountResponse_dto_1 = require("./dtos/AuthedAccountResponse.dto");
let AuthedController = class AuthedController {
    constructor(getAuthedAccountService, authApp) {
        this.getAuthedAccountService = getAuthedAccountService;
        this.authApp = authApp;
    }
    async resendSignupConfirm() {
        await this.authApp.signUpConfirmResend();
        return {
            code: 200,
            message: 'The signup confirmation message has been resent successfully.',
        };
    }
    async getAuthedAcccount() {
        return this.getAuthedAccountService.getAccount();
    }
};
exports.AuthedController = AuthedController;
__decorate([
    (0, common_1.Post)('/signup/verify/resend'),
    (0, swagger_1.ApiOperation)({ summary: 'Resend the signup confirmation message' }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                code: { type: 'number', example: 200 },
                message: { type: 'string', example: 'resent successfully.' },
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuthedController.prototype, "resendSignupConfirm", null);
__decorate([
    (0, common_1.Get)('/account'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve the authenticated account' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The authenticated account.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(AuthedAccountResponse_dto_1.AuthedAccountResponseDto) },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuthedController.prototype, "getAuthedAcccount", null);
exports.AuthedController = AuthedController = __decorate([
    (0, common_1.Controller)('/auth'),
    (0, swagger_1.ApiTags)('Auth'),
    (0, swagger_1.ApiExtraModels)(AuthedAccountResponse_dto_1.AuthedAccountResponseDto),
    (0, TenancyGlobal_guard_1.TenantAgnosticRoute)(),
    (0, EnsureUserVerified_guard_1.IgnoreUserVerifiedRoute)(),
    (0, throttler_1.Throttle)({ auth: {} }),
    __metadata("design:paramtypes", [GetAuthedAccount_service_1.GetAuthenticatedAccount,
        AuthApplication_sevice_1.AuthenticationApplication])
], AuthedController);
//# sourceMappingURL=Authed.controller.js.map