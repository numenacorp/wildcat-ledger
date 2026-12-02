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
exports.ImportAls = void 0;
const async_hooks_1 = require("async_hooks");
const common_1 = require("@nestjs/common");
let ImportAls = class ImportAls {
    constructor() {
        this.als = new async_hooks_1.AsyncLocalStorage();
    }
    run(callback) {
        return this.als.run(new Map(), callback);
    }
    runPreview(callback) {
        return this.run(() => {
            this.markAsImport();
            this.markAsImportPreview();
            return callback();
        });
    }
    runCommit(callback) {
        return this.run(() => {
            this.markAsImport();
            this.markAsImportCommit();
            return callback();
        });
    }
    getStore() {
        return this.als.getStore();
    }
    markAsImport(flag = true) {
        const store = this.getStore();
        store?.set('isImport', flag);
    }
    markAsImportCommit(flag = true) {
        const store = this.getStore();
        store?.set('isImportCommit', flag);
    }
    markAsImportPreview(flag = true) {
        const store = this.getStore();
        store?.set('isImportPreview', flag);
    }
    get isImport() {
        return !!this.getStore()?.get('isImport');
    }
    get isImportCommit() {
        return !!this.getStore()?.get('isImportCommit');
    }
    get isImportPreview() {
        return !!this.getStore()?.get('isImportPreview');
    }
};
exports.ImportAls = ImportAls;
exports.ImportAls = ImportAls = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], ImportAls);
//# sourceMappingURL=ImportALS.js.map