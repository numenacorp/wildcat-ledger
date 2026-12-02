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
exports.ImportFileProcessCommit = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const ImportFileProcess_1 = require("./ImportFileProcess");
const ImportALS_1 = require("./ImportALS");
const common_1 = require("@nestjs/common");
const events_1 = require("../../common/events/events");
const TenancyDB_constants_1 = require("../Tenancy/TenancyDB/TenancyDB.constants");
let ImportFileProcessCommit = class ImportFileProcessCommit {
    constructor(importFile, importAls, eventEmitter, tenantKnex) {
        this.importFile = importFile;
        this.importAls = importAls;
        this.eventEmitter = eventEmitter;
        this.tenantKnex = tenantKnex;
    }
    commit(importId) {
        return this.importAls.runCommit(() => this.commitAlsRun(importId));
    }
    async commitAlsRun(importId) {
        const trx = await this.tenantKnex().transaction({
            isolationLevel: 'read uncommitted',
        });
        const meta = await this.importFile.import(importId, trx);
        await trx.commit();
        await this.eventEmitter.emitAsync(events_1.events.import.onImportCommitted, {
            meta,
            importId,
        });
        return meta;
    }
};
exports.ImportFileProcessCommit = ImportFileProcessCommit;
exports.ImportFileProcessCommit = ImportFileProcessCommit = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [ImportFileProcess_1.ImportFileProcess,
        ImportALS_1.ImportAls,
        event_emitter_1.EventEmitter2, Function])
], ImportFileProcessCommit);
//# sourceMappingURL=ImportFileProcessCommit.js.map