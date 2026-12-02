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
exports.ManualJournalImportable = void 0;
const Yup = require("yup");
const common_1 = require("@nestjs/common");
const Importable_1 = require("../../Import/Importable");
const CreateManualJournal_service_1 = require("./CreateManualJournal.service");
const constants_1 = require("../constants");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const ManualJournal_1 = require("../models/ManualJournal");
let ManualJournalImportable = class ManualJournalImportable extends Importable_1.Importable {
    constructor(createManualJournalService) {
        super();
        this.createManualJournalService = createManualJournalService;
    }
    importable(createJournalDTO, trx) {
        return this.createManualJournalService.makeJournalEntries(createJournalDTO, trx);
    }
    transform(createDTO, _context) {
        return createDTO;
    }
    paramsValidationSchema() {
        return Yup.object().shape({
            autoIncrement: Yup.boolean(),
        });
    }
    sampleData() {
        return constants_1.ManualJournalsSampleData;
    }
};
exports.ManualJournalImportable = ManualJournalImportable;
exports.ManualJournalImportable = ManualJournalImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: ManualJournal_1.ManualJournal.name }),
    __metadata("design:paramtypes", [CreateManualJournal_service_1.CreateManualJournalService])
], ManualJournalImportable);
//# sourceMappingURL=ManualJournalsImport.js.map