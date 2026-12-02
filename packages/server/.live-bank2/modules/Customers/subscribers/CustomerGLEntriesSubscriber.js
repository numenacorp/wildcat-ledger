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
exports.CustomerWriteGLOpeningBalanceSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const CustomerGLEntriesStorage_1 = require("../CustomerGLEntriesStorage");
let CustomerWriteGLOpeningBalanceSubscriber = class CustomerWriteGLOpeningBalanceSubscriber {
    constructor(customerGLEntries) {
        this.customerGLEntries = customerGLEntries;
    }
    async handleWriteOpenBalanceEntries({ customer, trx, }) {
        if (customer.openingBalance) {
            await this.customerGLEntries.writeCustomerOpeningBalance(customer.id, trx);
        }
    }
    async handleRevertOpeningBalanceEntries({ customerId, trx, }) {
        await this.customerGLEntries.revertCustomerOpeningBalance(customerId, trx);
    }
    async handleRewriteOpeningEntriesOnChanged({ customer, trx, }) {
        if (customer.openingBalance) {
            await this.customerGLEntries.rewriteCustomerOpeningBalance(customer.id, trx);
        }
        else {
            await this.customerGLEntries.revertCustomerOpeningBalance(customer.id, trx);
        }
    }
};
exports.CustomerWriteGLOpeningBalanceSubscriber = CustomerWriteGLOpeningBalanceSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.customers.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CustomerWriteGLOpeningBalanceSubscriber.prototype, "handleWriteOpenBalanceEntries", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.customers.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CustomerWriteGLOpeningBalanceSubscriber.prototype, "handleRevertOpeningBalanceEntries", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.customers.onOpeningBalanceChanged),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CustomerWriteGLOpeningBalanceSubscriber.prototype, "handleRewriteOpeningEntriesOnChanged", null);
exports.CustomerWriteGLOpeningBalanceSubscriber = CustomerWriteGLOpeningBalanceSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CustomerGLEntriesStorage_1.CustomerGLEntriesStorage])
], CustomerWriteGLOpeningBalanceSubscriber);
//# sourceMappingURL=CustomerGLEntriesSubscriber.js.map