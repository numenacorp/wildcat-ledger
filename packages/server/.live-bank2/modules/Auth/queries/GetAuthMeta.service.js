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
exports.GetAuthMetaService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let GetAuthMetaService = class GetAuthMetaService {
    constructor(configService) {
        this.configService = configService;
    }
    async getAuthMeta() {
        return {
            signupDisabled: this.configService.get('signupRestrictions.disabled'),
            googleEnabled: this.configService.get('google.enabled') ?? false,
        };
    }
};
exports.GetAuthMetaService = GetAuthMetaService;
exports.GetAuthMetaService = GetAuthMetaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], GetAuthMetaService);
//# sourceMappingURL=GetAuthMeta.service.js.map