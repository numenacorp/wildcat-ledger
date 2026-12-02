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
exports.ExtSequencesService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const TABLE = 'ext_sequences';
let ExtSequencesService = class ExtSequencesService {
    constructor(tenantKnex) {
        this.tenantKnex = tenantKnex;
    }
    async next(name, count = 1) {
        const knex = this.tenantKnex();
        return knex.transaction(async (trx) => {
            await trx.raw(`INSERT INTO ?? (??, ??) VALUES (?, LAST_INSERT_ID(?))
         ON DUPLICATE KEY UPDATE ?? = LAST_INSERT_ID(?? + ?)`, [TABLE, 'name', 'value', name, count, 'value', 'value', count]);
            const [rows] = await trx.raw('SELECT LAST_INSERT_ID() AS value');
            const last = Number(rows[0].value ?? rows[0].VALUE);
            return last - count + 1;
        });
    }
};
exports.ExtSequencesService = ExtSequencesService;
exports.ExtSequencesService = ExtSequencesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function])
], ExtSequencesService);
//# sourceMappingURL=ExtSequences.service.js.map