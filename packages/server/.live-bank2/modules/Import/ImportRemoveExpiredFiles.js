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
exports.ImportDeleteExpiredFiles = void 0;
const moment = require("moment");
const bluebird = require("bluebird");
const _utils_1 = require("./_utils");
const common_1 = require("@nestjs/common");
const Import_1 = require("./models/Import");
let ImportDeleteExpiredFiles = class ImportDeleteExpiredFiles {
    constructor(importModel) {
        this.importModel = importModel;
    }
    async deleteExpiredFiles() {
        const yesterday = moment().subtract(1, 'hour').format('YYYY-MM-DD HH:mm');
        const expiredImports = await this.importModel
            .query()
            .where('createdAt', '<', yesterday);
        await bluebird.map(expiredImports, async (expiredImport) => {
            await (0, _utils_1.deleteImportFile)(expiredImport.filename);
        }, { concurrency: 10 });
        const expiredImportsIds = expiredImports.map((expiredImport) => expiredImport.id);
        if (expiredImportsIds.length > 0) {
            await this.importModel.query().whereIn('id', expiredImportsIds).delete();
        }
    }
};
exports.ImportDeleteExpiredFiles = ImportDeleteExpiredFiles;
exports.ImportDeleteExpiredFiles = ImportDeleteExpiredFiles = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Import_1.ImportModel.name)),
    __metadata("design:paramtypes", [Object])
], ImportDeleteExpiredFiles);
//# sourceMappingURL=ImportRemoveExpiredFiles.js.map