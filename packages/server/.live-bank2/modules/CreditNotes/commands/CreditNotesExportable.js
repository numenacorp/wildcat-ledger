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
exports.CreditNotesExportable = void 0;
const Exportable_1 = require("../../Export/Exportable");
const CreditNoteApplication_service_1 = require("../CreditNoteApplication.service");
const common_1 = require("@nestjs/common");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const CreditNote_1 = require("../models/CreditNote");
let CreditNotesExportable = class CreditNotesExportable extends Exportable_1.Exportable {
    constructor(creditNotesApp) {
        super();
        this.creditNotesApp = creditNotesApp;
    }
    exportable(query) {
        const filterQuery = (query) => {
            query.withGraphFetched('branch');
            query.withGraphFetched('warehouse');
        };
        const parsedQuery = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            ...query,
            page: 1,
            pageSize: 12000,
            filterQuery,
        };
        return this.creditNotesApp
            .getCreditNotes(parsedQuery)
            .then((output) => output.data);
    }
};
exports.CreditNotesExportable = CreditNotesExportable;
exports.CreditNotesExportable = CreditNotesExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: CreditNote_1.CreditNote.name }),
    __metadata("design:paramtypes", [CreditNoteApplication_service_1.CreditNoteApplication])
], CreditNotesExportable);
//# sourceMappingURL=CreditNotesExportable.js.map