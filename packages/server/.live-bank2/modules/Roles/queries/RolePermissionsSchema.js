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
exports.RolePermissionsSchema = void 0;
const AbilitySchema_1 = require("../AbilitySchema");
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const lodash_1 = require("lodash");
let RolePermissionsSchema = class RolePermissionsSchema {
    constructor(i18nService) {
        this.i18nService = i18nService;
    }
    getRolePermissionsSchema() {
        const schema = (0, lodash_1.cloneDeep)(AbilitySchema_1.AbilitySchema);
        return schema.map((subject) => {
            subject.subjectLabel = this.i18nService.t(subject.subjectLabel);
            if (subject.abilities) {
                subject.abilities = subject.abilities.map((ability) => ({
                    ...ability,
                    label: this.i18nService.t(ability.label),
                }));
            }
            if (subject.extraAbilities) {
                subject.extraAbilities = subject.extraAbilities.map((ability) => ({
                    ...ability,
                    label: this.i18nService.t(ability.label),
                }));
            }
            return subject;
        });
    }
};
exports.RolePermissionsSchema = RolePermissionsSchema;
exports.RolePermissionsSchema = RolePermissionsSchema = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [nestjs_i18n_1.I18nService])
], RolePermissionsSchema);
//# sourceMappingURL=RolePermissionsSchema.js.map