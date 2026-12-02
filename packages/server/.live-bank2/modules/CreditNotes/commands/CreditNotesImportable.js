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
exports.CreditNotesImportable = void 0;
const common_1 = require("@nestjs/common");
const CreateCreditNote_service_1 = require("./CreateCreditNote.service");
const Importable_1 = require("../../Import/Importable");
const Import_decorator_1 = require("../../Import/decorators/Import.decorator");
const CreditNote_1 = require("../models/CreditNote");
let CreditNotesImportable = class CreditNotesImportable extends Importable_1.Importable {
    constructor(createCreditNoteImportable) {
        super();
        this.createCreditNoteImportable = createCreditNoteImportable;
    }
    importable(createAccountDTO, trx) {
        return this.createCreditNoteImportable.creditCreditNote(createAccountDTO, trx);
    }
    get concurrency() {
        return 1;
    }
    sampleData() {
        return [];
    }
};
exports.CreditNotesImportable = CreditNotesImportable;
exports.CreditNotesImportable = CreditNotesImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: CreditNote_1.CreditNote.name }),
    __metadata("design:paramtypes", [CreateCreditNote_service_1.CreateCreditNoteService])
], CreditNotesImportable);
//# sourceMappingURL=CreditNotesImportable.js.map