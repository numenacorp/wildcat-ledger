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
exports.SendSignupVerificationMailProcessor = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const Auth_constants_1 = require("../Auth.constants");
const MailTransporter_service_1 = require("../../Mail/MailTransporter.service");
const AuthMailMessages_esrvice_1 = require("../AuthMailMessages.esrvice");
let SendSignupVerificationMailProcessor = class SendSignupVerificationMailProcessor extends bullmq_1.WorkerHost {
    constructor(authMailMesssages, mailTransporter) {
        super();
        this.authMailMesssages = authMailMesssages;
        this.mailTransporter = mailTransporter;
    }
    async process(job) {
        try {
            await this.authMailMesssages.sendSignupVerificationMail(job.data.email, job.data.fullName, job.data.token);
        }
        catch (error) {
            console.log('Error occured during send signup verification mail', error);
        }
    }
};
exports.SendSignupVerificationMailProcessor = SendSignupVerificationMailProcessor;
exports.SendSignupVerificationMailProcessor = SendSignupVerificationMailProcessor = __decorate([
    (0, bullmq_1.Processor)({
        name: Auth_constants_1.SendSignupVerificationMailQueue,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [AuthMailMessages_esrvice_1.AuthenticationMailMesssages,
        MailTransporter_service_1.MailTransporter])
], SendSignupVerificationMailProcessor);
//# sourceMappingURL=SendSignupVerificationMail.processor.js.map