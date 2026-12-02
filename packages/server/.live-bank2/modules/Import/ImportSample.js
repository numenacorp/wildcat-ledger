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
exports.ImportSampleService = void 0;
const XLSX = require("xlsx");
const _utils_1 = require("./_utils");
const common_1 = require("@nestjs/common");
const ImportableRegistry_1 = require("./ImportableRegistry");
let ImportSampleService = class ImportSampleService {
    constructor(importableRegistry) {
        this.importableRegistry = importableRegistry;
    }
    async sample(resource, format) {
        const _resource = (0, _utils_1.sanitizeResourceName)(resource);
        const importable = await this.importableRegistry.getImportable(_resource);
        const data = importable.sampleData();
        const workbook = XLSX.utils.book_new();
        const worksheet = XLSX.utils.json_to_sheet(data);
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
        if (format === 'csv') {
            const csvOutput = XLSX.utils.sheet_to_csv(worksheet);
            return csvOutput;
        }
        else {
            const xlsxOutput = XLSX.write(workbook, {
                bookType: 'xlsx',
                type: 'buffer',
            });
            return xlsxOutput;
        }
    }
};
exports.ImportSampleService = ImportSampleService;
exports.ImportSampleService = ImportSampleService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ImportableRegistry_1.ImportableRegistry])
], ImportSampleService);
//# sourceMappingURL=ImportSample.js.map