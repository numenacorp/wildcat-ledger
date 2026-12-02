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
exports.ManualJournalsExportable = void 0;
const Exportable_1 = require("../../Export/Exportable");
const constants_1 = require("../../Export/constants");
const common_1 = require("@nestjs/common");
const ManualJournalsApplication_service_1 = require("../ManualJournalsApplication.service");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
const ManualJournal_1 = require("../models/ManualJournal");
let ManualJournalsExportable = class ManualJournalsExportable extends Exportable_1.Exportable {
    constructor(manualJournalsApplication) {
        super();
        this.manualJournalsApplication = manualJournalsApplication;
    }
    exportable(query) {
        const parsedQuery = {
            sortOrder: 'desc',
            columnSortBy: 'created_at',
            ...query,
            page: 1,
            pageSize: constants_1.EXPORT_SIZE_LIMIT,
        };
        return this.manualJournalsApplication
            .getManualJournals(parsedQuery)
            .then((output) => output.data);
    }
};
exports.ManualJournalsExportable = ManualJournalsExportable;
exports.ManualJournalsExportable = ManualJournalsExportable = __decorate([
    (0, common_1.Injectable)(),
    (0, ExportableModel_decorator_1.ExportableService)({ name: ManualJournal_1.ManualJournal.name }),
    __metadata("design:paramtypes", [ManualJournalsApplication_service_1.ManualJournalsApplication])
], ManualJournalsExportable);
//# sourceMappingURL=ManualJournalExportable.js.map