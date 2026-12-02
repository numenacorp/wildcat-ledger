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
exports.ExtAccountTreeService = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const TABLE = 'ext_account_tree';
const ACCOUNT_NAME_MAX_LENGTH = 255;
let ExtAccountTreeService = class ExtAccountTreeService {
    constructor(tenantKnex) {
        this.tenantKnex = tenantKnex;
    }
    internalName(name, code, token) {
        const suffix = code ? ` (${code})` : ` (#${token})`;
        return `${name.slice(0, ACCOUNT_NAME_MAX_LENGTH - suffix.length)}${suffix}`;
    }
    async register(node, trx) {
        await trx(TABLE).insert({
            accountId: node.accountId,
            parentAccountId: node.parentAccountId,
            name: node.name,
            code: node.code,
            isTypeRoot: Boolean(node.isTypeRoot),
            createdAt: trx.fn.now(),
            updatedAt: trx.fn.now(),
        });
    }
    async setParent(accountId, parentAccountId, trx) {
        await trx(TABLE)
            .where({ accountId })
            .update({ parentAccountId, updatedAt: trx.fn.now() });
    }
    async update(accountId, changes, trx) {
        if (Object.keys(changes).length === 0)
            return;
        await trx(TABLE)
            .where({ accountId })
            .update({ ...changes, updatedAt: trx.fn.now() });
    }
    async remove(accountId, trx) {
        await trx(TABLE).where({ accountId }).delete();
    }
    async get(accountId, trx) {
        const row = await (trx ?? this.tenantKnex())(TABLE)
            .where({ accountId })
            .first();
        return row ? this.toNode(row) : null;
    }
    async list(trx) {
        const rows = await (trx ?? this.tenantKnex())(TABLE).orderBy('accountId');
        return rows.map((row) => this.toNode(row));
    }
    toNode(row) {
        return {
            accountId: Number(row.accountId),
            parentAccountId: row.parentAccountId === null ? null : Number(row.parentAccountId),
            name: row.name,
            code: row.code ?? null,
            isTypeRoot: Boolean(row.isTypeRoot),
            version: Number(row.version ?? 1),
        };
    }
};
exports.ExtAccountTreeService = ExtAccountTreeService;
exports.ExtAccountTreeService = ExtAccountTreeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function])
], ExtAccountTreeService);
//# sourceMappingURL=ExtAccountTree.service.js.map