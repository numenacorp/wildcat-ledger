"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxRateModel = void 0;
const Model_1 = require("../../../models/Model");
const ExportableModel_decorator_1 = require("../../Export/decorators/ExportableModel.decorator");
let TaxRateModel = class TaxRateModel extends Model_1.BaseModel {
    static get tableName() {
        return 'tax_rates';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [];
    }
    static get modifiers() {
        return {};
    }
    static get relationMappings() {
        return {};
    }
};
exports.TaxRateModel = TaxRateModel;
exports.TaxRateModel = TaxRateModel = __decorate([
    (0, ExportableModel_decorator_1.ExportableModel)()
], TaxRateModel);
//# sourceMappingURL=TaxRate.model.js.map