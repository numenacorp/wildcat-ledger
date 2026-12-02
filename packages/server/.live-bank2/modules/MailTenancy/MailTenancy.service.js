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
exports.MailTenancy = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const config_1 = require("@nestjs/config");
let MailTenancy = class MailTenancy {
    constructor(tenancyContext, config) {
        this.tenancyContext = tenancyContext;
        this.config = config;
    }
    async senders() {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const from = this.config.get('mail.from');
        const fromAddress = typeof from === 'string' ? from : from?.address;
        return [
            {
                mail: fromAddress,
                label: tenantMetadata.name,
                primary: true,
            },
        ].filter((item) => item.mail);
    }
};
exports.MailTenancy = MailTenancy;
exports.MailTenancy = MailTenancy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        config_1.ConfigService])
], MailTenancy);
//# sourceMappingURL=MailTenancy.service.js.map