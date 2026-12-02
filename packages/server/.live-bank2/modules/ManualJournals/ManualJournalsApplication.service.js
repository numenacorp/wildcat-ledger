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
exports.ManualJournalsApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateManualJournal_service_1 = require("./commands/CreateManualJournal.service");
const EditManualJournal_service_1 = require("./commands/EditManualJournal.service");
const PublishManualJournal_service_1 = require("./commands/PublishManualJournal.service");
const GetManualJournal_service_1 = require("./queries/GetManualJournal.service");
const DeleteManualJournal_service_1 = require("./commands/DeleteManualJournal.service");
const GetManualJournals_service_1 = require("./queries/GetManualJournals.service");
const BulkDeleteManualJournals_service_1 = require("./BulkDeleteManualJournals.service");
const ValidateBulkDeleteManualJournals_service_1 = require("./ValidateBulkDeleteManualJournals.service");
let ManualJournalsApplication = class ManualJournalsApplication {
    constructor(createManualJournalService, editManualJournalService, deleteManualJournalService, publishManualJournalService, getManualJournalService, getManualJournalsService, bulkDeleteManualJournalsService, validateBulkDeleteManualJournalsService) {
        this.createManualJournalService = createManualJournalService;
        this.editManualJournalService = editManualJournalService;
        this.deleteManualJournalService = deleteManualJournalService;
        this.publishManualJournalService = publishManualJournalService;
        this.getManualJournalService = getManualJournalService;
        this.getManualJournalsService = getManualJournalsService;
        this.bulkDeleteManualJournalsService = bulkDeleteManualJournalsService;
        this.validateBulkDeleteManualJournalsService = validateBulkDeleteManualJournalsService;
        this.createManualJournal = (manualJournalDTO) => {
            return this.createManualJournalService.makeJournalEntries(manualJournalDTO);
        };
        this.editManualJournal = (manualJournalId, manualJournalDTO) => {
            return this.editManualJournalService.editJournalEntries(manualJournalId, manualJournalDTO);
        };
        this.deleteManualJournal = (manualJournalId) => {
            return this.deleteManualJournalService.deleteManualJournal(manualJournalId);
        };
        this.bulkDeleteManualJournals = (manualJournalIds, options) => {
            return this.bulkDeleteManualJournalsService.bulkDeleteManualJournals(manualJournalIds, options);
        };
        this.validateBulkDeleteManualJournals = (manualJournalIds) => {
            return this.validateBulkDeleteManualJournalsService.validateBulkDeleteManualJournals(manualJournalIds);
        };
        this.publishManualJournal = (manualJournalId) => {
            return this.publishManualJournalService.publishManualJournal(manualJournalId);
        };
        this.getManualJournal = (manualJournalId) => {
            return this.getManualJournalService.getManualJournal(manualJournalId);
        };
        this.getManualJournals = (filterDTO) => {
            return this.getManualJournalsService.getManualJournals(filterDTO);
        };
    }
};
exports.ManualJournalsApplication = ManualJournalsApplication;
exports.ManualJournalsApplication = ManualJournalsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateManualJournal_service_1.CreateManualJournalService,
        EditManualJournal_service_1.EditManualJournal,
        DeleteManualJournal_service_1.DeleteManualJournalService,
        PublishManualJournal_service_1.PublishManualJournal,
        GetManualJournal_service_1.GetManualJournal,
        GetManualJournals_service_1.GetManualJournals,
        BulkDeleteManualJournals_service_1.BulkDeleteManualJournalsService,
        ValidateBulkDeleteManualJournals_service_1.ValidateBulkDeleteManualJournalsService])
], ManualJournalsApplication);
//# sourceMappingURL=ManualJournalsApplication.service.js.map