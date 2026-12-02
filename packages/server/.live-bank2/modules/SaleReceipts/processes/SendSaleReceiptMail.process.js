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
exports.SendSaleReceiptMailProcess = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const SaleReceiptMailNotification_1 = require("../commands/SaleReceiptMailNotification");
const nestjs_cls_1 = require("nestjs-cls");
let SendSaleReceiptMailProcess = class SendSaleReceiptMailProcess extends bullmq_1.WorkerHost {
    constructor(saleReceiptMailNotification, clsService) {
        super();
        this.saleReceiptMailNotification = saleReceiptMailNotification;
        this.clsService = clsService;
    }
    async process(job) {
        const { messageOpts, saleReceiptId, organizationId, userId } = job.data;
        this.clsService.set('organizationId', organizationId);
        this.clsService.set('userId', userId);
        try {
            await this.saleReceiptMailNotification.sendMail(saleReceiptId, messageOpts);
        }
        catch (error) {
            console.error('Failed to process receipt mail job:', error);
            throw error;
        }
    }
};
exports.SendSaleReceiptMailProcess = SendSaleReceiptMailProcess;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_2.Job]),
    __metadata("design:returntype", Promise)
], SendSaleReceiptMailProcess.prototype, "process", null);
exports.SendSaleReceiptMailProcess = SendSaleReceiptMailProcess = __decorate([
    (0, bullmq_1.Processor)({
        name: constants_1.SendSaleReceiptMailQueue,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [SaleReceiptMailNotification_1.SaleReceiptMailNotification,
        nestjs_cls_1.ClsService])
], SendSaleReceiptMailProcess);
//# sourceMappingURL=SendSaleReceiptMail.process.js.map