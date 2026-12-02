"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamicFilterRoleAbstractor = void 0;
const moment = require("moment");
const Parser_1 = require("../../../libs/logic-evaluation/Parser");
const Lexer_1 = require("../../../libs/logic-evaluation/Lexer");
const DynamicFilterQueryParser_1 = require("./DynamicFilterQueryParser");
const constants_1 = require("./constants");
class DynamicFilterRoleAbstractor {
    constructor() {
        this.filterRoles = [];
        this.responseMeta = {};
        this.relationFields = [];
        this.convertRolesMapByIndex = (model, roles) => {
            const rolesIndexSet = {};
            roles.forEach((role) => {
                rolesIndexSet[role.index] = this.buildRoleQuery(model, role);
            });
            return rolesIndexSet;
        };
        this.buildFilterRolesQuery = (model, roles, logicExpression = '') => {
            const rolesIndexSet = this.convertRolesMapByIndex(model, roles);
            const lexer = new Lexer_1.Lexer(logicExpression);
            const tokens = lexer.getTokens();
            const parser = new Parser_1.Parser(tokens);
            const parsedTree = parser.parse();
            const queryParser = new DynamicFilterQueryParser_1.DynamicFilterQueryParser(parsedTree, rolesIndexSet);
            return queryParser.parse();
        };
        this.buildFilterQuery = (model, roles, logicExpression) => {
            const basicExpression = this.parseLogicExpression(logicExpression);
            return (builder) => {
                this.buildFilterRolesQuery(model, roles, basicExpression)(builder);
            };
        };
        this.getFieldComparatorColumn = (field) => {
            return field.fieldType === constants_1.FIELD_TYPE.RELATION
                ? this.getFieldComparatorRelationColumn(field)
                : `${this.tableName}.${field.column}`;
        };
        this.buildRoleQuery = (model, role) => {
            const field = model.getField(role.fieldKey);
            const comparatorColumn = this.getFieldComparatorColumn(field);
            if (typeof field.filterCustomQuery !== 'undefined') {
                return (builder) => {
                    field.filterCustomQuery(builder, role);
                };
            }
            switch (field.fieldType) {
                case constants_1.FIELD_TYPE.BOOLEAN:
                case constants_1.FIELD_TYPE.ENUMERATION:
                    return this.booleanRoleQueryBuilder(role, comparatorColumn);
                case constants_1.FIELD_TYPE.NUMBER:
                    return this.numberRoleQueryBuilder(role, comparatorColumn);
                case constants_1.FIELD_TYPE.DATE:
                    return this.dateQueryBuilder(role, comparatorColumn);
                case constants_1.FIELD_TYPE.TEXT:
                default:
                    return this.textRoleQueryBuilder(role, comparatorColumn);
            }
        };
        this.booleanRoleQueryBuilder = (role, comparatorColumn) => {
            switch (role.comparator) {
                case constants_1.COMPARATOR_TYPE.EQUALS:
                case constants_1.COMPARATOR_TYPE.EQUAL:
                case constants_1.COMPARATOR_TYPE.IS:
                default:
                    return (builder) => {
                        builder.where(comparatorColumn, '=', role.value);
                    };
                case constants_1.COMPARATOR_TYPE.NOT_EQUAL:
                case constants_1.COMPARATOR_TYPE.NOT_EQUALS:
                case constants_1.COMPARATOR_TYPE.IS_NOT:
                    return (builder) => {
                        builder.where(comparatorColumn, '<>', role.value);
                    };
            }
        };
        this.numberRoleQueryBuilder = (role, comparatorColumn) => {
            switch (role.comparator) {
                case constants_1.COMPARATOR_TYPE.EQUALS:
                case constants_1.COMPARATOR_TYPE.EQUAL:
                default:
                    return (builder) => {
                        builder.where(comparatorColumn, '=', role.value);
                    };
                case constants_1.COMPARATOR_TYPE.NOT_EQUAL:
                case constants_1.COMPARATOR_TYPE.NOT_EQUALS:
                    return (builder) => {
                        builder.whereNot(comparatorColumn, role.value);
                    };
                case constants_1.COMPARATOR_TYPE.BIGGER_THAN:
                case constants_1.COMPARATOR_TYPE.BIGGER:
                    return (builder) => {
                        builder.where(comparatorColumn, '>', role.value);
                    };
                case constants_1.COMPARATOR_TYPE.BIGGER_OR_EQUALS:
                    return (builder) => {
                        builder.where(comparatorColumn, '>=', role.value);
                    };
                case constants_1.COMPARATOR_TYPE.SMALLER_THAN:
                case constants_1.COMPARATOR_TYPE.SMALLER:
                    return (builder) => {
                        builder.where(comparatorColumn, '<', role.value);
                    };
                case constants_1.COMPARATOR_TYPE.SMALLER_OR_EQUALS:
                    return (builder) => {
                        builder.where(comparatorColumn, '<=', role.value);
                    };
            }
        };
        this.textRoleQueryBuilder = (role, comparatorColumn) => {
            switch (role.comparator) {
                case constants_1.COMPARATOR_TYPE.EQUAL:
                case constants_1.COMPARATOR_TYPE.EQUALS:
                case constants_1.COMPARATOR_TYPE.IS:
                default:
                    return (builder) => {
                        builder.where(comparatorColumn, role.value);
                    };
                case constants_1.COMPARATOR_TYPE.NOT_EQUALS:
                case constants_1.COMPARATOR_TYPE.NOT_EQUAL:
                case constants_1.COMPARATOR_TYPE.IS_NOT:
                    return (builder) => {
                        builder.whereNot(comparatorColumn, role.value);
                    };
                case constants_1.COMPARATOR_TYPE.CONTAIN:
                case constants_1.COMPARATOR_TYPE.CONTAINS:
                    return (builder) => {
                        builder.where(comparatorColumn, 'LIKE', `%${role.value}%`);
                    };
                case constants_1.COMPARATOR_TYPE.NOT_CONTAIN:
                case constants_1.COMPARATOR_TYPE.NOT_CONTAINS:
                    return (builder) => {
                        builder.whereNot(comparatorColumn, 'LIKE', `%${role.value}%`);
                    };
                case constants_1.COMPARATOR_TYPE.STARTS_WITH:
                case constants_1.COMPARATOR_TYPE.START_WITH:
                    return (builder) => {
                        builder.where(comparatorColumn, 'LIKE', `${role.value}%`);
                    };
                case constants_1.COMPARATOR_TYPE.ENDS_WITH:
                case constants_1.COMPARATOR_TYPE.END_WITH:
                    return (builder) => {
                        builder.where(comparatorColumn, 'LIKE', `%${role.value}`);
                    };
            }
        };
        this.dateQueryBuilder = (role, comparatorColumn) => {
            switch (role.comparator) {
                case constants_1.COMPARATOR_TYPE.AFTER:
                case constants_1.COMPARATOR_TYPE.BEFORE:
                    return (builder) => {
                        this.dateQueryAfterBeforeComparator(role, comparatorColumn, builder);
                    };
                case constants_1.COMPARATOR_TYPE.IN:
                    return (builder) => {
                        this.dateQueryInComparator(role, comparatorColumn, builder);
                    };
            }
        };
        this.dateQueryInComparator = (role, comparatorColumn, builder) => {
            const hasTimeFormat = moment(role.value, 'YYYY-MM-DD HH:MM', true).isValid();
            const dateFormat = 'YYYY-MM-DD HH:MM:SS';
            if (hasTimeFormat) {
                const targetDateTime = moment(role.value).format(dateFormat);
                builder.where(comparatorColumn, '=', targetDateTime);
            }
            else {
                const startDate = moment(role.value).startOf('day');
                const endDate = moment(role.value).endOf('day');
                builder.where(comparatorColumn, '>=', startDate.format(dateFormat));
                builder.where(comparatorColumn, '<=', endDate.format(dateFormat));
            }
        };
        this.dateQueryAfterBeforeComparator = (role, comparatorColumn, builder) => {
            const comparator = role.comparator === constants_1.COMPARATOR_TYPE.BEFORE ? '<' : '>';
            const hasTimeFormat = moment(role.value, 'YYYY-MM-DD HH:MM', true).isValid();
            const targetDate = moment(role.value);
            const dateFormat = 'YYYY-MM-DD HH:MM:SS';
            if (!hasTimeFormat) {
                if (role.comparator === constants_1.COMPARATOR_TYPE.BEFORE) {
                    targetDate.startOf('day');
                }
                else {
                    targetDate.endOf('day');
                }
            }
            const comparatorValue = targetDate.format(dateFormat);
            builder.where(comparatorColumn, comparator, comparatorValue);
        };
        this.setRelationIfRelationField = (fieldKey) => {
            const field = this.model.getField(fieldKey);
            const isAlreadyRegistered = this.relationFields.some((field) => field === fieldKey);
            if (!isAlreadyRegistered &&
                field &&
                field.fieldType === constants_1.FIELD_TYPE.RELATION) {
                this.relationFields.push(field.relationKey);
            }
        };
    }
    setModel(model) {
        this.model = model;
        this.tableName = model.tableName;
    }
    parseLogicExpression(logicExpression) {
        return logicExpression.replace(/or|OR/g, '||').replace(/and|AND/g, '&&');
    }
    getFieldComparatorRelationColumn(field) {
        const relation = this.model.relationMappings[field.relationKey];
        if (relation) {
            const relationModel = relation.modelClass;
            const relationColumn = field.relationEntityKey === 'id'
                ? 'id'
                : relationModel.getField(field.relationEntityKey, 'column');
            return `${relationModel.tableName}.${relationColumn}`;
        }
    }
    getModel() {
        return this.model;
    }
    onInitialize() { }
    buildQuery() {
        throw new Error('Method not implemented.');
    }
    getResponseMeta() {
        return this.responseMeta;
    }
}
exports.DynamicFilterRoleAbstractor = DynamicFilterRoleAbstractor;
//# sourceMappingURL=DynamicFilterRoleAbstractor.js.map