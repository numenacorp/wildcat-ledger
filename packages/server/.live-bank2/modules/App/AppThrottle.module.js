"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppThrottleModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const throttler_1 = require("@nestjs/throttler");
const throttler_storage_redis_1 = require("@nest-lab/throttler-storage-redis");
let AppThrottleModule = class AppThrottleModule {
};
exports.AppThrottleModule = AppThrottleModule;
exports.AppThrottleModule = AppThrottleModule = __decorate([
    (0, common_1.Module)({
        imports: [
            throttler_1.ThrottlerModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => {
                    const isTest = process.env.NODE_ENV === 'test' ||
                        process.env.JEST_WORKER_ID !== undefined;
                    if (isTest) {
                        return {
                            throttlers: [
                                {
                                    name: 'default',
                                    ttl: 60000,
                                    limit: 1000000,
                                },
                                {
                                    name: 'auth',
                                    ttl: 60000,
                                    limit: 1000000,
                                },
                            ],
                        };
                    }
                    const host = configService.get('redis.host') || 'localhost';
                    const port = Number(configService.get('redis.port') || 6379);
                    const password = configService.get('redis.password');
                    const db = configService.get('redis.db');
                    const globalTtl = configService.get('throttle.global.ttl');
                    const globalLimit = configService.get('throttle.global.limit');
                    const authTtl = configService.get('throttle.auth.ttl');
                    const authLimit = configService.get('throttle.auth.limit');
                    return {
                        throttlers: [
                            {
                                name: 'default',
                                ttl: globalTtl,
                                limit: globalLimit,
                            },
                            {
                                name: 'auth',
                                ttl: authTtl,
                                limit: authLimit,
                            },
                        ],
                        storage: new throttler_storage_redis_1.ThrottlerStorageRedisService({
                            host,
                            port,
                            password,
                            db,
                        }),
                    };
                },
            }),
        ],
    })
], AppThrottleModule);
//# sourceMappingURL=AppThrottle.module.js.map