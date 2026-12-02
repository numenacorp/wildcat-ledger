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
exports.OrganizationBaseCurrencyLocking = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const LockMutateBaseCurrency_decorator_1 = require("../../../common/decorators/LockMutateBaseCurrency.decorator");
const core_1 = require("@nestjs/core");
let OrganizationBaseCurrencyLocking = class OrganizationBaseCurrencyLocking {
    constructor(moduleRef) {
        this.moduleRef = moduleRef;
    }
    getModelsPreventsMutate() {
        const lockedModels = (0, LockMutateBaseCurrency_decorator_1.getPreventMutateBaseCurrencyModels)();
        const filteredEntries = Array.from(lockedModels).filter(([_key, Model]) => !!Model.preventMutateBaseCurrency);
        return Object.fromEntries(filteredEntries);
    }
    async isModelMutateLocked(Model) {
        const validateQuery = Model.query();
        if (typeof Model?.modifiers?.preventMutateBaseCurrency !== 'undefined') {
            validateQuery.modify('preventMutateBaseCurrency');
        }
        else {
            validateQuery.select(['id']).first();
        }
        const validateResult = await validateQuery;
        const isValid = !(0, lodash_1.isEmpty)(validateResult);
        return isValid
            ? {
                modelName: Model.name,
                pluralName: Model.pluralName,
            }
            : false;
    }
    async baseCurrencyMutateLocks() {
        const PreventedModels = this.getModelsPreventsMutate();
        const opers = Object.entries(PreventedModels).map(([ModelName, _Model]) => {
            const InjectedModelProxy = this.moduleRef.get(ModelName, {
                strict: false,
            });
            const InjectedModel = InjectedModelProxy();
            return this.isModelMutateLocked(InjectedModel);
        });
        const results = await Promise.all(opers);
        return results.filter((result) => result !== false);
    }
    async isBaseCurrencyMutateLocked() {
        const locks = await this.baseCurrencyMutateLocks();
        return !(0, lodash_1.isEmpty)(locks);
    }
};
exports.OrganizationBaseCurrencyLocking = OrganizationBaseCurrencyLocking;
exports.OrganizationBaseCurrencyLocking = OrganizationBaseCurrencyLocking = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.ModuleRef])
], OrganizationBaseCurrencyLocking);
//# sourceMappingURL=OrganizationBaseCurrencyLocking.service.js.map