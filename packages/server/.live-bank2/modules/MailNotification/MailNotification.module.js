"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailNotificationModule = void 0;
const common_1 = require("@nestjs/common");
const ContactMailNotification_1 = require("./ContactMailNotification");
const MailTenancy_module_1 = require("../MailTenancy/MailTenancy.module");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
let MailNotificationModule = class MailNotificationModule {
};
exports.MailNotificationModule = MailNotificationModule;
exports.MailNotificationModule = MailNotificationModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, MailTenancy_module_1.MailTenancyModule],
        providers: [ContactMailNotification_1.ContactMailNotification],
        exports: [ContactMailNotification_1.ContactMailNotification],
    })
], MailNotificationModule);
//# sourceMappingURL=MailNotification.module.js.map