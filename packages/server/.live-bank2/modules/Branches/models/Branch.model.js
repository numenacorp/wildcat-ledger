"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Branch = void 0;
const Model_1 = require("../../../models/Model");
const InjectModelMeta_decorator_1 = require("../../Tenancy/TenancyModels/decorators/InjectModelMeta.decorator");
const Branch_meta_1 = require("./Branch.meta");
let Branch = class Branch extends Model_1.BaseModel {
    static get tableName() {
        return 'branches';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get modifiers() {
        return {
            isPrimary(query) {
                query.where('primary', true);
            },
        };
    }
};
exports.Branch = Branch;
exports.Branch = Branch = __decorate([
    (0, InjectModelMeta_decorator_1.InjectModelMeta)(Branch_meta_1.BranchMeta)
], Branch);
//# sourceMappingURL=Branch.model.js.map