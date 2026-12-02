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
var ExtUnitOfWork_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExtUnitOfWork = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_cls_1 = require("nestjs-cls");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const TransactionsHooks_1 = require("../../Tenancy/TenancyDB/TransactionsHooks");
const dbErrors_1 = require("./dbErrors");
const RESERVED_CONNECTIONS = 2;
const MAX_ATTEMPTS = 4;
let ExtUnitOfWork = ExtUnitOfWork_1 = class ExtUnitOfWork {
    constructor(uow, cls, configService) {
        this.uow = uow;
        this.cls = cls;
        this.configService = configService;
    }
    async withTransaction(work, trx) {
        if (trx) {
            return this.uow.withTransaction(work, trx);
        }
        const release = await this.acquire();
        try {
            for (let attempt = 1;; attempt += 1) {
                try {
                    return await this.uow.withTransaction(work, undefined, TransactionsHooks_1.IsolationLevel.READ_COMMITTED);
                }
                catch (error) {
                    if (!(0, dbErrors_1.isDeadlock)(error) || attempt >= MAX_ATTEMPTS) {
                        throw error;
                    }
                    await new Promise((resolve) => setTimeout(resolve, 25 * attempt));
                }
            }
        }
        finally {
            release();
        }
    }
    get limit() {
        const poolMax = Number(this.configService.get('tenantDatabase.poolMax')) || 7;
        return Math.max(1, poolMax - RESERVED_CONNECTIONS);
    }
    acquire() {
        const key = String(this.cls.get('organizationId'));
        let gate = ExtUnitOfWork_1.gates.get(key);
        if (!gate) {
            gate = { running: 0, waiting: [] };
            ExtUnitOfWork_1.gates.set(key, gate);
        }
        const held = gate;
        const release = () => {
            const next = held.waiting.shift();
            if (next) {
                next();
                return;
            }
            held.running -= 1;
            if (held.running === 0)
                ExtUnitOfWork_1.gates.delete(key);
        };
        if (held.running < this.limit) {
            held.running += 1;
            return Promise.resolve(release);
        }
        return new Promise((resolve) => {
            held.waiting.push(() => resolve(release));
        });
    }
};
exports.ExtUnitOfWork = ExtUnitOfWork;
ExtUnitOfWork.gates = new Map();
exports.ExtUnitOfWork = ExtUnitOfWork = ExtUnitOfWork_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        nestjs_cls_1.ClsService,
        config_1.ConfigService])
], ExtUnitOfWork);
//# sourceMappingURL=ExtUnitOfWork.service.js.map