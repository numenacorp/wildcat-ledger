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
exports.ExportAls = void 0;
const common_1 = require("@nestjs/common");
const async_hooks_1 = require("async_hooks");
let ExportAls = class ExportAls {
    constructor() {
        this.als = new async_hooks_1.AsyncLocalStorage();
    }
    run(callback) {
        return this.als.run(new Map(), () => {
            this.markAsExport();
            return callback();
        });
    }
    getStore() {
        return this.als.getStore();
    }
    markAsExport(flag = true) {
        const store = this.getStore();
        store?.set('isExport', flag);
    }
    get isExport() {
        return !!this.getStore()?.get('isExport');
    }
};
exports.ExportAls = ExportAls;
exports.ExportAls = ExportAls = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], ExportAls);
//# sourceMappingURL=ExportAls.js.map