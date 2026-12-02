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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualJournalGLEntries = void 0;
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const ManualJournal_1 = require("../models/ManualJournal");
const ManualJournalGL_1 = require("./ManualJournalGL");
let ManualJournalGLEntries = class ManualJournalGLEntries {
    constructor(manualJournalModel, ledgerStorage) {
        this.manualJournalModel = manualJournalModel;
        this.ledgerStorage = ledgerStorage;
        this.createManualJournalGLEntries = async (manualJournalId, trx) => {
            const manualJournal = await this.manualJournalModel()
                .query(trx)
                .findById(manualJournalId)
                .withGraphFetched('entries.account')
                .withGraphFetched('entries.trackingCategories');
            const ledger = new ManualJournalGL_1.ManualJournalGL(manualJournal).getManualJournalGLedger();
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.editManualJournalGLEntries = async (manualJournalId, trx) => {
            await this.revertManualJournalGLEntries(manualJournalId, trx);
            await this.createManualJournalGLEntries(manualJournalId, trx);
        };
        this.revertManualJournalGLEntries = async (manualJournalId, trx) => {
            return this.ledgerStorage.deleteByReference(manualJournalId, 'Journal', trx);
        };
    }
};
exports.ManualJournalGLEntries = ManualJournalGLEntries;
exports.ManualJournalGLEntries = ManualJournalGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __metadata("design:paramtypes", [Function, LedgerStorage_service_1.LedgerStorageService])
], ManualJournalGLEntries);
//# sourceMappingURL=ManualJournalGLEntries.js.map