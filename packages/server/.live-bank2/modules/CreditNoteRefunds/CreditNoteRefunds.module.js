"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditNoteRefundsModule = void 0;
const common_1 = require("@nestjs/common");
const CreateRefundCreditNote_service_1 = require("./commands/CreateRefundCreditNote.service");
const DeleteRefundCreditNote_service_1 = require("./commands/DeleteRefundCreditNote.service");
const RefundCreditNote_service_1 = require("./commands/RefundCreditNote.service");
const RefundSyncCreditNoteBalance_1 = require("./commands/RefundSyncCreditNoteBalance");
const CreditNotesRefundsApplication_service_1 = require("./CreditNotesRefundsApplication.service");
const CreditNoteRefunds_controller_1 = require("./CreditNoteRefunds.controller");
const CreditNotes_module_1 = require("../CreditNotes/CreditNotes.module");
const GetCreditNoteRefunds_service_1 = require("./queries/GetCreditNoteRefunds.service");
const GetRefundCreditNoteTransaction_service_1 = require("./queries/GetRefundCreditNoteTransaction.service");
const RefundCreditNoteGLEntries_1 = require("./commands/RefundCreditNoteGLEntries");
const RefundCreditNoteGLEntriesSubscriber_1 = require("../CreditNotes/subscribers/RefundCreditNoteGLEntriesSubscriber");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
let CreditNoteRefundsModule = class CreditNoteRefundsModule {
};
exports.CreditNoteRefundsModule = CreditNoteRefundsModule;
exports.CreditNoteRefundsModule = CreditNoteRefundsModule = __decorate([
    (0, common_1.Module)({
        imports: [(0, common_1.forwardRef)(() => CreditNotes_module_1.CreditNotesModule), Ledger_module_1.LedgerModule, Accounts_module_1.AccountsModule],
        providers: [
            CreateRefundCreditNote_service_1.CreateRefundCreditNoteService,
            DeleteRefundCreditNote_service_1.DeleteRefundCreditNoteService,
            RefundCreditNote_service_1.RefundCreditNoteService,
            RefundSyncCreditNoteBalance_1.RefundSyncCreditNoteBalanceService,
            CreditNotesRefundsApplication_service_1.CreditNotesRefundsApplication,
            GetCreditNoteRefunds_service_1.GetCreditNoteRefundsService,
            GetRefundCreditNoteTransaction_service_1.GetRefundCreditNoteTransaction,
            RefundCreditNoteGLEntries_1.RefundCreditNoteGLEntries,
            RefundCreditNoteGLEntriesSubscriber_1.RefundCreditNoteGLEntriesSubscriber,
        ],
        exports: [RefundSyncCreditNoteBalance_1.RefundSyncCreditNoteBalanceService],
        controllers: [CreditNoteRefunds_controller_1.CreditNoteRefundsController],
    })
], CreditNoteRefundsModule);
//# sourceMappingURL=CreditNoteRefunds.module.js.map