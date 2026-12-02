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
exports.SerializeInterceptor = exports.DEFAULT_STRATEGY = void 0;
exports.camelToSnake = camelToSnake;
exports.snakeToCamel = snakeToCamel;
const common_1 = require("@nestjs/common");
const operators_1 = require("rxjs/operators");
const deepdash_1 = require("../../utils/deepdash");
const OpaqueKeys_1 = require("../decorators/OpaqueKeys");
function camelToSnake(value) {
    if (value === null || value === undefined) {
        return value;
    }
    return (0, deepdash_1.mapKeysDeep)(value, (_value, key, parent, context) => {
        if (Array.isArray(parent)) {
            context.skipChildren = true;
            return key;
        }
        return key
            .split(/(?=[A-Z])/)
            .join('_')
            .toLowerCase();
    });
}
function snakeToCamel(value) {
    if (value === null || value === undefined) {
        return value;
    }
    return (0, deepdash_1.mapKeysDeep)(value, (_value, key, parent, context) => {
        if (Array.isArray(parent)) {
            context.skipChildren = true;
            return key;
        }
        const converted = key.replace(/([-_]\w)/g, (group) => group[1].toUpperCase());
        return converted[0].toLowerCase() + converted.slice(1);
    });
}
exports.DEFAULT_STRATEGY = {
    in: snakeToCamel,
    out: camelToSnake,
};
let SerializeInterceptor = class SerializeInterceptor {
    constructor(strategy = exports.DEFAULT_STRATEGY) {
        this.strategy = strategy;
    }
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const opaqueKeys = (0, OpaqueKeys_1.getOpaqueKeys)(context.getClass());
        request.body = (0, OpaqueKeys_1.withOpaqueKeys)(request.body, opaqueKeys, this.strategy.in);
        request.query = this.strategy.in(request.query);
        return next
            .handle()
            .pipe((0, operators_1.map)((response) => (0, OpaqueKeys_1.withOpaqueKeys)(response, opaqueKeys, this.strategy.out)));
    }
};
exports.SerializeInterceptor = SerializeInterceptor;
exports.SerializeInterceptor = SerializeInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Optional)()),
    __metadata("design:paramtypes", [Object])
], SerializeInterceptor);
//# sourceMappingURL=serialize.interceptor.js.map