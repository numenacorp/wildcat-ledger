"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicListFilterRoles = void 0;
const common_1 = require("@nestjs/common");
const validator = require("is-my-json-valid");
const DynamicFilterAdvancedFilter_1 = require("./DynamicFilter/DynamicFilterAdvancedFilter");
const DynamicFilterRoleAbstractor_1 = require("./DynamicFilter/DynamicFilterRoleAbstractor");
const ServiceError_1 = require("../Items/ServiceError");
const constants_1 = require("./constants");
let DynamicListFilterRoles = class DynamicListFilterRoles extends DynamicFilterRoleAbstractor_1.DynamicFilterRoleAbstractor {
    constructor() {
        super(...arguments);
        this.validateFilterRolesSchema = (filterRoles) => {
            const validate = validator({
                required: ['fieldKey', 'value'],
                type: 'object',
                properties: {
                    condition: { type: 'string' },
                    fieldKey: { type: 'string' },
                },
            });
            const invalidFields = filterRoles.filter((filterRole) => {
                return !validate(filterRole);
            });
            if (invalidFields.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.STRINGIFIED_FILTER_ROLES_INVALID);
            }
        };
        this.getFilterRolesFieldsNotExist = (model, filterRoles) => {
            return filterRoles
                .filter((filterRole) => !model.getField(filterRole.fieldKey))
                .map((filterRole) => filterRole.fieldKey);
        };
        this.validateFilterRolesFieldsExistance = (model, filterRoles) => {
            const invalidFieldsKeys = this.getFilterRolesFieldsNotExist(model, filterRoles);
            if (invalidFieldsKeys.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.FILTER_ROLES_FIELDS_NOT_FOUND);
            }
        };
        this.incrementFilterRolesIndex = (filterRoles) => {
            return filterRoles.map((filterRole, index) => ({
                ...filterRole,
                index: index + 1,
            }));
        };
        this.dynamicList = (model, filterRoles) => {
            const filterRolesParsed = this.incrementFilterRolesIndex(filterRoles);
            this.validateFilterRolesSchema(filterRolesParsed);
            this.validateFilterRolesFieldsExistance(model, filterRoles);
            return new DynamicFilterAdvancedFilter_1.DynamicFilterAdvancedFilter(filterRolesParsed);
        };
    }
};
exports.DynamicListFilterRoles = DynamicListFilterRoles;
exports.DynamicListFilterRoles = DynamicListFilterRoles = __decorate([
    (0, common_1.Injectable)()
], DynamicListFilterRoles);
//# sourceMappingURL=DynamicListFilterRoles.service.js.map