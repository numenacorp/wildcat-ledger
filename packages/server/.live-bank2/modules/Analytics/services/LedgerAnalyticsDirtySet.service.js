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
exports.LedgerAnalyticsDirtySet = void 0;
const common_1 = require("@nestjs/common");
const nestjs_redis_1 = require("@liaoliaots/nestjs-redis");
const Analytics_constants_1 = require("../Analytics.constants");
let LedgerAnalyticsDirtySet = class LedgerAnalyticsDirtySet {
    constructor(redisService) {
        this.redisService = redisService;
    }
    async mark(organizationId) {
        try {
            await this.redisService
                .getOrThrow()
                .sadd(Analytics_constants_1.LEDGER_ANALYTICS_DIRTY_SET_KEY, organizationId);
        }
        catch {
        }
    }
    async unmark(organizationId) {
        try {
            await this.redisService
                .getOrThrow()
                .srem(Analytics_constants_1.LEDGER_ANALYTICS_DIRTY_SET_KEY, organizationId);
        }
        catch {
        }
    }
    async list() {
        try {
            return await this.redisService
                .getOrThrow()
                .smembers(Analytics_constants_1.LEDGER_ANALYTICS_DIRTY_SET_KEY);
        }
        catch {
            return [];
        }
    }
};
exports.LedgerAnalyticsDirtySet = LedgerAnalyticsDirtySet;
exports.LedgerAnalyticsDirtySet = LedgerAnalyticsDirtySet = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [nestjs_redis_1.RedisService])
], LedgerAnalyticsDirtySet);
//# sourceMappingURL=LedgerAnalyticsDirtySet.service.js.map