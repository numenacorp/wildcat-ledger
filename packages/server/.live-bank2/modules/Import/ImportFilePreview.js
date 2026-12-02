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
exports.ImportFilePreview = void 0;
const common_1 = require("@nestjs/common");
const ImportFileProcess_1 = require("./ImportFileProcess");
const ImportALS_1 = require("./ImportALS");
const TenancyDB_constants_1 = require("../Tenancy/TenancyDB/TenancyDB.constants");
let ImportFilePreview = class ImportFilePreview {
    constructor(importFile, importAls, tenantKnex) {
        this.importFile = importFile;
        this.importAls = importAls;
        this.tenantKnex = tenantKnex;
    }
    async preview(importId) {
        return this.importAls.runPreview(() => this.previewAlsRun(importId));
    }
    async previewAlsRun(importId) {
        const trx = await this.tenantKnex().transaction({
            isolationLevel: 'read uncommitted',
        });
        const meta = await this.importFile.import(importId, trx);
        await trx.rollback();
        return meta;
    }
};
exports.ImportFilePreview = ImportFilePreview;
exports.ImportFilePreview = ImportFilePreview = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [ImportFileProcess_1.ImportFileProcess,
        ImportALS_1.ImportAls, Function])
], ImportFilePreview);
//# sourceMappingURL=ImportFilePreview.js.map