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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var PlaidWebooks_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaidWebooks = void 0;
const PlaidItem_1 = require("../models/PlaidItem");
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const BankingPlaid_types_1 = require("../types/BankingPlaid.types");
let PlaidWebooks = PlaidWebooks_1 = class PlaidWebooks {
    constructor(eventPublisher, plaidItemModel, updateTransitionsQueue) {
        this.eventPublisher = eventPublisher;
        this.plaidItemModel = plaidItemModel;
        this.updateTransitionsQueue = updateTransitionsQueue;
    }
    async webhooks(plaidItemId, webhookType, webhookCode) {
        const _webhookType = webhookType.toLowerCase();
        const webhookHandlerMap = {
            transactions: this.handleTransactionsWebooks.bind(this),
            item: this.itemsHandler.bind(this),
        };
        const webhookHandler = webhookHandlerMap[_webhookType] || this.unhandledWebhook;
        await webhookHandler(plaidItemId, webhookCode);
        if (PlaidWebooks_1.AUDITABLE_WEBHOOKS[_webhookType]?.has(webhookCode)) {
            await this.eventPublisher.emitAsync(events_1.events.plaid.onWebhookReceived, {
                plaidItemId,
                webhookType: _webhookType,
                webhookCode,
            });
        }
    }
    async unhandledWebhook(webhookType, webhookCode, plaidItemId) {
        console.log(`UNHANDLED ${webhookType} WEBHOOK: ${webhookCode}: Plaid item id ${plaidItemId}: unhandled webhook type received.`);
    }
    serverLogAndEmitSocket(additionalInfo, webhookCode, plaidItemId) {
        console.log(`PLAID WEBHOOK: TRANSACTIONS: ${webhookCode}: Plaid_item_id ${plaidItemId}: ${additionalInfo}`);
    }
    async handleTransactionsWebooks(plaidItemId, webhookCode) {
        const plaidItem = await this.plaidItemModel()
            .query()
            .findOne({ plaidItemId })
            .throwIfNotFound();
        switch (webhookCode) {
            case 'SYNC_UPDATES_AVAILABLE': {
                if (plaidItem.isPaused) {
                    this.serverLogAndEmitSocket('Plaid item syncing is paused.', webhookCode, plaidItemId);
                    return;
                }
                await this.updateTransitionsQueue.add(BankingPlaid_types_1.UpdateBankingPlaidTransitionsJob, { plaidItemId }, { jobId: plaidItemId });
                this.serverLogAndEmitSocket('Transactions sync queued.', webhookCode, plaidItemId);
                break;
            }
            case 'DEFAULT_UPDATE':
            case 'INITIAL_UPDATE':
            case 'HISTORICAL_UPDATE':
                break;
            default:
                this.serverLogAndEmitSocket(`unhandled webhook type received.`, webhookCode, plaidItemId);
        }
    }
    async itemsHandler(plaidItemId, webhookCode) {
        switch (webhookCode) {
            case 'WEBHOOK_UPDATE_ACKNOWLEDGED':
                this.serverLogAndEmitSocket('is updated', webhookCode, plaidItemId);
                break;
            case 'ERROR': {
                break;
            }
            case 'PENDING_EXPIRATION': {
                break;
            }
            default:
                this.serverLogAndEmitSocket('unhandled webhook type received.', webhookCode, plaidItemId);
        }
    }
};
exports.PlaidWebooks = PlaidWebooks;
PlaidWebooks.AUDITABLE_WEBHOOKS = {
    transactions: new Set(['SYNC_UPDATES_AVAILABLE']),
    item: new Set([
        'WEBHOOK_UPDATE_ACKNOWLEDGED',
        'ERROR',
        'PENDING_EXPIRATION',
    ]),
};
exports.PlaidWebooks = PlaidWebooks = PlaidWebooks_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(PlaidItem_1.PlaidItem.name)),
    __param(2, (0, bullmq_1.InjectQueue)(BankingPlaid_types_1.UpdateBankingPlaidTransitionsQueueJob)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2, Function, bullmq_2.Queue])
], PlaidWebooks);
//# sourceMappingURL=PlaidWebhooks.js.map