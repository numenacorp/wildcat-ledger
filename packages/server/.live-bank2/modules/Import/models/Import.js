"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportModel = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class ImportModel extends Model_1.BaseModel {
    static get tableName() {
        return 'imports';
    }
    static get virtualAttributes() {
        return ['mappingParsed'];
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    get isMapped() {
        return Boolean(this.mapping);
    }
    get columnsParsed() {
        try {
            return JSON.parse(this.columns);
        }
        catch {
            return [];
        }
    }
    get paramsParsed() {
        try {
            return JSON.parse(this.params);
        }
        catch {
            return [];
        }
    }
    get mappingParsed() {
        try {
            return JSON.parse(this.mapping);
        }
        catch {
            return [];
        }
    }
    static get relationMappings() {
        const { TenantModel } = require('../../System/models/TenantModel');
        return {
            tenant: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TenantModel,
                join: {
                    from: 'imports.tenantId',
                    to: 'tenants.id',
                },
            },
        };
    }
}
exports.ImportModel = ImportModel;
//# sourceMappingURL=Import.js.map