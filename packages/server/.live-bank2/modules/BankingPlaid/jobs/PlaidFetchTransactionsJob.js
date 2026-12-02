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
exports.PlaidFetchTransactionsProcessor = void 0;
const nestjs_cls_1 = require("nestjs-cls");
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const bullmq_2 = require("bullmq");
const BankingPlaid_types_1 = require("../types/BankingPlaid.types");
const PlaidUpdateTransactions_1 = require("../command/PlaidUpdateTransactions");
const SetupPlaidItemTenant_service_1 = require("../command/SetupPlaidItemTenant.service");
const Socket_gateway_1 = require("../../Socket/Socket.gateway");
let PlaidFetchTransactionsProcessor = class PlaidFetchTransactionsProcessor extends bullmq_1.WorkerHost {
    constructor(plaidFetchTransactionsService, setupPlaidItemService, socketGateway) {
        super();
        this.plaidFetchTransactionsService = plaidFetchTransactionsService;
        this.setupPlaidItemService = setupPlaidItemService;
        this.socketGateway = socketGateway;
    }
    async process(job) {
        const { plaidItemId } = job.data;
        try {
            await this.setupPlaidItemService.setupPlaidTenant(plaidItemId, () => {
                return this.plaidFetchTransactionsService.updateTransactions(plaidItemId);
            });
            this.socketGateway.emitNewTransactionsData();
        }
        catch (error) {
            console.log(error);
        }
    }
};
exports.PlaidFetchTransactionsProcessor = PlaidFetchTransactionsProcessor;
__decorate([
    (0, nestjs_cls_1.UseCls)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [bullmq_2.Job]),
    __metadata("design:returntype", Promise)
], PlaidFetchTransactionsProcessor.prototype, "process", null);
exports.PlaidFetchTransactionsProcessor = PlaidFetchTransactionsProcessor = __decorate([
    (0, bullmq_1.Processor)({
        name: BankingPlaid_types_1.UpdateBankingPlaidTransitionsQueueJob,
        scope: common_1.Scope.REQUEST,
    }),
    __metadata("design:paramtypes", [PlaidUpdateTransactions_1.PlaidUpdateTransactions,
        SetupPlaidItemTenant_service_1.SetupPlaidItemTenantService,
        Socket_gateway_1.SocketGateway])
], PlaidFetchTransactionsProcessor);
//# sourceMappingURL=PlaidFetchTransactionsJob.js.map