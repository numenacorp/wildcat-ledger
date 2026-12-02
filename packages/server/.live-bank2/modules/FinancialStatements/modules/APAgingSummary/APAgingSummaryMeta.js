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
exports.APAgingSummaryMeta = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const AgingSummaryMeta_1 = require("../AgingSummary/AgingSummaryMeta");
let APAgingSummaryMeta = class APAgingSummaryMeta {
    constructor(agingSummaryMeta, i18n) {
        this.agingSummaryMeta = agingSummaryMeta;
        this.i18n = i18n;
    }
    async meta(query) {
        const commonMeta = await this.agingSummaryMeta.meta(query);
        return {
            ...commonMeta,
            sheetName: this.i18n.t('aging_summary.ap_sheet_name'),
        };
    }
};
exports.APAgingSummaryMeta = APAgingSummaryMeta;
exports.APAgingSummaryMeta = APAgingSummaryMeta = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [AgingSummaryMeta_1.AgingSummaryMeta,
        nestjs_i18n_1.I18nService])
], APAgingSummaryMeta);
//# sourceMappingURL=APAgingSummaryMeta.js.map