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
exports.ExtSettingsService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const TABLE = 'ext_settings';
let ExtSettingsService = class ExtSettingsService {
    constructor(tenantKnex) {
        this.tenantKnex = tenantKnex;
    }
    async get(key, trx) {
        const row = await (trx ?? this.tenantKnex())(TABLE).where({ key }).first();
        return row ? JSON.parse(row.value) : null;
    }
    async set(key, value, trx) {
        await trx(TABLE).where({ key }).delete();
        if (value === null || value === undefined)
            return;
        await trx(TABLE).insert({ key, value: JSON.stringify(value) });
    }
    async all(trx) {
        const rows = await (trx ?? this.tenantKnex())(TABLE);
        return Object.fromEntries(rows.map((row) => [row.key, JSON.parse(row.value)]));
    }
};
exports.ExtSettingsService = ExtSettingsService;
exports.ExtSettingsService = ExtSettingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function])
], ExtSettingsService);
//# sourceMappingURL=ExtSettings.service.js.map