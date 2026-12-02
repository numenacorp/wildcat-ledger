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
exports.UnitOfWork = void 0;
const common_1 = require("@nestjs/common");
const TransactionsHooks_1 = require("./TransactionsHooks");
const TenancyDB_constants_1 = require("./TenancyDB.constants");
let UnitOfWork = class UnitOfWork {
    constructor(tenantKex) {
        this.tenantKex = tenantKex;
        this.withTransaction = async (work, trx, isolationLevel = TransactionsHooks_1.IsolationLevel.READ_UNCOMMITTED) => {
            const knex = this.tenantKex();
            let _trx = trx;
            if (!_trx) {
                _trx = await knex.transaction({ isolationLevel });
            }
            try {
                const result = await work(_trx);
                if (!trx) {
                    await _trx.commit();
                }
                return result;
            }
            catch (error) {
                if (!trx) {
                    try {
                        await _trx.rollback();
                    }
                    catch (_rollbackError) {
                    }
                }
                throw error;
            }
        };
    }
};
exports.UnitOfWork = UnitOfWork;
exports.UnitOfWork = UnitOfWork = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function])
], UnitOfWork);
//# sourceMappingURL=UnitOfWork.service.js.map