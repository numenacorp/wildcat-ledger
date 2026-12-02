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
exports.TransactionLandedCost = void 0;
const R = require("ramda");
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../../Items/ServiceError");
const core_1 = require("@nestjs/core");
const sanitize_model_name_1 = require("../../../../utils/sanitize-model-name");
const ExpenseLandedCost_service_1 = require("./ExpenseLandedCost.service");
const BillLandedCost_service_1 = require("./BillLandedCost.service");
const utils_1 = require("../utils");
let TransactionLandedCost = class TransactionLandedCost {
    constructor(billLandedCost, expenseLandedCost, moduleRef) {
        this.billLandedCost = billLandedCost;
        this.expenseLandedCost = expenseLandedCost;
        this.moduleRef = moduleRef;
        this.getModel = async (transactionType) => {
            const contextId = core_1.ContextIdFactory.create();
            const modelName = (0, sanitize_model_name_1.sanitizeModelName)(transactionType);
            const instance = await this.moduleRef.resolve(modelName, contextId, {
                strict: false,
            });
            if (!instance) {
                throw new ServiceError_1.ServiceError(utils_1.ERRORS.COST_TYPE_UNDEFINED);
            }
            return instance;
        };
        this.transformToLandedCost = (transactionType, transaction) => {
            return R.compose(R.when(R.always(transactionType === 'Bill'), this.billLandedCost.transformToLandedCost), R.when(R.always(transactionType === 'Expense'), this.expenseLandedCost.transformToLandedCost))(transaction);
        };
        this.transformToLandedCostEntry = (transactionType, transactionEntry) => {
            return R.compose(R.when(R.always(transactionType === 'Bill'), this.billLandedCost.transformToLandedCostEntry), R.when(R.always(transactionType === 'Expense'), this.expenseLandedCost.transformToLandedCostEntry))(transactionEntry);
        };
    }
};
exports.TransactionLandedCost = TransactionLandedCost;
exports.TransactionLandedCost = TransactionLandedCost = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BillLandedCost_service_1.BillLandedCost,
        ExpenseLandedCost_service_1.ExpenseLandedCost,
        core_1.ModuleRef])
], TransactionLandedCost);
//# sourceMappingURL=TransctionLandedCost.service.js.map