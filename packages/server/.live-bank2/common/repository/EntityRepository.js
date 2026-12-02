"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityRepository = void 0;
const lodash_1 = require("lodash");
const ModelEntityNotFound_1 = require("../exceptions/ModelEntityNotFound");
function applyGraphFetched(withRelations, builder) {
    const relations = Array.isArray(withRelations)
        ? withRelations
        : typeof withRelations === 'string'
            ? withRelations.split(',').map((relation) => relation.trim())
            : [];
    relations.forEach((relation) => {
        builder.withGraphFetched(relation);
    });
}
class EntityRepository {
    constructor() {
        this.idColumn = 'id';
    }
    get model() {
        throw new Error("The repository's model is not defined.");
    }
    all(withRelations, trx) {
        const builder = this.model.query(trx);
        applyGraphFetched(withRelations, builder);
        return builder;
    }
    find(attributeValues = {}, withRelations) {
        const builder = this.model.query().where(attributeValues);
        applyGraphFetched(withRelations, builder);
        return builder;
    }
    findWhereNot(attributeValues = {}, withRelations) {
        const builder = this.model.query().whereNot(attributeValues);
        applyGraphFetched(withRelations, builder);
        return builder;
    }
    findWhereIn(searchParam, attributeValues, withRelations) {
        const commonBuilder = (builder) => {
            applyGraphFetched(withRelations, builder);
        };
        if ((0, lodash_1.isString)(searchParam)) {
            return this.model
                .query()
                .whereIn(searchParam, attributeValues)
                .onBuild(commonBuilder);
        }
        else {
            const builder = this.model.query(this.knex).onBuild(commonBuilder);
            (0, lodash_1.forOwn)(searchParam, (value, key) => {
                if (Array.isArray(value)) {
                    builder.whereIn(key, value);
                }
                else {
                    builder.where(key, value);
                }
            });
            return builder;
        }
    }
    async findOne(attributeValues = {}, withRelations) {
        const results = await this.find(attributeValues, withRelations);
        return results[0] || null;
    }
    findOneById(id, withRelations) {
        return this.findOne({ [this.idColumn]: id }, withRelations);
    }
    create(entity, trx) {
        const instanceDTO = (0, lodash_1.cloneDeep)(entity);
        return this.model.query(trx).insert(instanceDTO);
    }
    async update(entity, whereAttributes, trx) {
        const entityDto = (0, lodash_1.cloneDeep)(entity);
        const identityClause = {};
        if (Array.isArray(this.idColumn)) {
            this.idColumn.forEach((idColumn) => (identityClause[idColumn] = entityDto[idColumn]));
        }
        else {
            identityClause[this.idColumn] = entityDto[this.idColumn];
        }
        const whereConditions = whereAttributes || identityClause;
        const modifiedEntitiesCount = await this.model
            .query(trx)
            .where(whereConditions)
            .update(entityDto);
        if (modifiedEntitiesCount === 0) {
            throw new ModelEntityNotFound_1.ModelEntityNotFound(entityDto[this.idColumn]);
        }
        return modifiedEntitiesCount;
    }
    deleteBy(attributeValues, trx) {
        return this.model.query(trx).delete().where(attributeValues);
    }
    deleteById(id, trx) {
        return this.deleteBy({
            [this.idColumn]: id,
        }, trx);
    }
    deleteWhereIn(field, values, trx) {
        return this.model.query(trx).whereIn(field, values).delete();
    }
    deleteWhereIdIn(values, trx) {
        return this.deleteWhereIn(this.idColumn, values, trx);
    }
    upsertGraph(graph, options) {
        const graphCloned = (0, lodash_1.cloneDeep)(graph);
        return this.model.query().upsertGraph(graphCloned, options);
    }
    changeNumber(whereAttributes, field, amount, trx) {
        const changeMethod = amount > 0 ? 'increment' : 'decrement';
        return this.model
            .query(trx)
            .where(whereAttributes)[changeMethod](field, Math.abs(amount));
    }
}
exports.EntityRepository = EntityRepository;
//# sourceMappingURL=EntityRepository.js.map