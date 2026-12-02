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
exports.TemplateInjectable = void 0;
const nestjs_i18n_1 = require("nestjs-i18n");
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const template_render_1 = require("../../utils/template-render");
let TemplateInjectable = class TemplateInjectable {
    constructor(tenancyContext, i18n) {
        this.tenancyContext = tenancyContext;
        this.i18n = i18n;
    }
    async render(filename, options) {
        const organization = await this.tenancyContext.getTenant(true);
        return (0, template_render_1.templateRender)(filename, {
            organizationName: organization.metadata.name,
            organizationEmail: '',
            __: this.i18n.t,
            ...options,
        });
    }
};
exports.TemplateInjectable = TemplateInjectable;
exports.TemplateInjectable = TemplateInjectable = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        nestjs_i18n_1.I18nService])
], TemplateInjectable);
//# sourceMappingURL=TemplateInjectable.service.js.map