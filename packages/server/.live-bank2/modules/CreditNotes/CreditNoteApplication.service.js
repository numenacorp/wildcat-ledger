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
exports.CreditNoteApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateCreditNote_service_1 = require("./commands/CreateCreditNote.service");
const DeleteCreditNote_service_1 = require("./commands/DeleteCreditNote.service");
const EditCreditNote_service_1 = require("./commands/EditCreditNote.service");
const OpenCreditNote_service_1 = require("./commands/OpenCreditNote.service");
const GetCreditNotePdf_serivce_1 = require("./queries/GetCreditNotePdf.serivce");
const GetCreditNotes_service_1 = require("./queries/GetCreditNotes.service");
const GetCreditNoteState_service_1 = require("./queries/GetCreditNoteState.service");
const GetCreditNote_service_1 = require("./queries/GetCreditNote.service");
const BulkDeleteCreditNotes_service_1 = require("./BulkDeleteCreditNotes.service");
const ValidateBulkDeleteCreditNotes_service_1 = require("./ValidateBulkDeleteCreditNotes.service");
const SendCreditNoteMail_1 = require("./commands/SendCreditNoteMail");
const GetCreditNoteMailState_service_1 = require("./queries/GetCreditNoteMailState.service");
let CreditNoteApplication = class CreditNoteApplication {
    constructor(createCreditNoteService, editCreditNoteService, openCreditNoteService, deleteCreditNoteService, getCreditNotePdfService, getCreditNotesService, getCreditNoteStateService, getCreditNoteService, bulkDeleteCreditNotesService, validateBulkDeleteCreditNotesService, sendCreditNoteMailService, getCreditNoteMailStateService) {
        this.createCreditNoteService = createCreditNoteService;
        this.editCreditNoteService = editCreditNoteService;
        this.openCreditNoteService = openCreditNoteService;
        this.deleteCreditNoteService = deleteCreditNoteService;
        this.getCreditNotePdfService = getCreditNotePdfService;
        this.getCreditNotesService = getCreditNotesService;
        this.getCreditNoteStateService = getCreditNoteStateService;
        this.getCreditNoteService = getCreditNoteService;
        this.bulkDeleteCreditNotesService = bulkDeleteCreditNotesService;
        this.validateBulkDeleteCreditNotesService = validateBulkDeleteCreditNotesService;
        this.sendCreditNoteMailService = sendCreditNoteMailService;
        this.getCreditNoteMailStateService = getCreditNoteMailStateService;
    }
    createCreditNote(creditNoteDTO) {
        return this.createCreditNoteService.creditCreditNote(creditNoteDTO);
    }
    editCreditNote(creditNoteId, creditNoteDTO) {
        return this.editCreditNoteService.editCreditNote(creditNoteId, creditNoteDTO);
    }
    openCreditNote(creditNoteId) {
        return this.openCreditNoteService.openCreditNote(creditNoteId);
    }
    deleteCreditNote(creditNoteId) {
        return this.deleteCreditNoteService.deleteCreditNote(creditNoteId);
    }
    getCreditNotePdf(creditNoteId) {
        return this.getCreditNotePdfService.getCreditNotePdf(creditNoteId);
    }
    getCreditNoteHtml(creditNoteId) {
        return this.getCreditNotePdfService.getCreditNoteHtml(creditNoteId);
    }
    getCreditNotes(creditNotesQuery) {
        return this.getCreditNotesService.getCreditNotesList(creditNotesQuery);
    }
    getCreditNoteState() {
        return this.getCreditNoteStateService.getCreditNoteState();
    }
    getCreditNote(creditNoteId) {
        return this.getCreditNoteService.getCreditNote(creditNoteId);
    }
    bulkDeleteCreditNotes(creditNoteIds, options) {
        return this.bulkDeleteCreditNotesService.bulkDeleteCreditNotes(creditNoteIds, options);
    }
    validateBulkDeleteCreditNotes(creditNoteIds) {
        return this.validateBulkDeleteCreditNotesService.validateBulkDeleteCreditNotes(creditNoteIds);
    }
    sendCreditNoteMail(creditNoteId, mailOptions) {
        return this.sendCreditNoteMailService.triggerMail(creditNoteId, mailOptions);
    }
    getCreditNoteMailState(creditNoteId) {
        return this.getCreditNoteMailStateService.getCreditNoteMailState(creditNoteId);
    }
};
exports.CreditNoteApplication = CreditNoteApplication;
exports.CreditNoteApplication = CreditNoteApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateCreditNote_service_1.CreateCreditNoteService,
        EditCreditNote_service_1.EditCreditNoteService,
        OpenCreditNote_service_1.OpenCreditNoteService,
        DeleteCreditNote_service_1.DeleteCreditNoteService,
        GetCreditNotePdf_serivce_1.GetCreditNotePdf,
        GetCreditNotes_service_1.GetCreditNotesService,
        GetCreditNoteState_service_1.GetCreditNoteState,
        GetCreditNote_service_1.GetCreditNoteService,
        BulkDeleteCreditNotes_service_1.BulkDeleteCreditNotesService,
        ValidateBulkDeleteCreditNotes_service_1.ValidateBulkDeleteCreditNotesService,
        SendCreditNoteMail_1.SendCreditNoteMail,
        GetCreditNoteMailState_service_1.GetCreditNoteMailStateService])
], CreditNoteApplication);
//# sourceMappingURL=CreditNoteApplication.service.js.map