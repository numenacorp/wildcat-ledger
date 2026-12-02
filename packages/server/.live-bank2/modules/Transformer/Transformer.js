"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Transformer = void 0;
const moment = require("moment");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../common/fp");
const lodash_1 = require("lodash");
const format_number_1 = require("../../utils/format-number");
const EXPORT_DTE_FORMAT = 'YYYY-MM-DD';
class Transformer {
    constructor() {
        this.includeAttributes = () => {
            return [];
        };
        this.excludeAttributes = () => {
            return [];
        };
        this.isExcludeAllAttributes = () => {
            return (0, lodash_1.includes)(this.excludeAttributes(), '*');
        };
        this.transform = (object) => {
            return object;
        };
        this.preCollectionTransform = (object) => {
            return object;
        };
        this.postCollectionTransform = (object) => {
            return object;
        };
        this.work = (object) => {
            if (Array.isArray(object)) {
                const preTransformed = this.preCollectionTransform(object);
                const transformed = preTransformed.map(this.getTransformation);
                return this.postCollectionTransform(transformed);
            }
            else if ((0, lodash_1.isObject)(object)) {
                return this.getTransformation(object);
            }
            return object;
        };
        this.getTransformation = (item) => {
            const normlizedItem = this.normalizeModelItem(item);
            return (0, function_1.flow)(this.includeAttributesTransformed, (0, fp_1.when)(this.hasExcludeAttributes, this.excludeAttributesTransformed), this.transform)(normlizedItem);
        };
        this.normalizeModelItem = (item) => {
            return !(0, lodash_1.isUndefined)(item.toJSON) ? item.toJSON() : item;
        };
        this.excludeAttributesTransformed = (item) => {
            const exclude = this.excludeAttributes();
            return (0, lodash_1.omit)(item, exclude);
        };
        this.getIncludeAttributesTransformed = (item) => {
            const attributes = this.includeAttributes();
            return attributes
                .filter((attribute) => (0, lodash_1.isFunction)(this[attribute]) || !(0, lodash_1.isUndefined)(item[attribute]))
                .reduce((acc, attribute) => {
                acc[attribute] = (0, lodash_1.isFunction)(this[attribute])
                    ? this[attribute](item)
                    : item[attribute];
                return acc;
            }, {});
        };
        this.includeAttributesTransformed = (item) => {
            const excludeAll = this.isExcludeAllAttributes();
            const virtualAttrs = this.getIncludeAttributesTransformed(item);
            return {
                ...(!excludeAll ? item : {}),
                ...virtualAttrs,
            };
        };
        this.hasExcludeAttributes = () => {
            return this.excludeAttributes().length > 0;
        };
        this.dateFormat = 'YYYY MMM DD';
    }
    setDateFormat(format) {
        this.dateFormat = format;
    }
    formatDate(date, format) {
        const _format = this.context.exportAls.isExport
            ? EXPORT_DTE_FORMAT
            : format || this.dateFormat;
        return date ? moment(date).format(_format) : '';
    }
    formatDateFromNow(date) {
        return date ? moment(date).fromNow(true) : '';
    }
    formatNumber(number, props) {
        return (0, format_number_1.formatNumber)(number, { money: false, ...props });
    }
    formatMoney(money, options) {
        return (0, format_number_1.formatNumber)(money, {
            currencyCode: this.context.organization?.baseCurrency,
            money: true,
            ...options,
        });
    }
    item(obj, transformer, options) {
        transformer.setOptions(options);
        transformer.setContext(this.context);
        transformer.setDateFormat(this.dateFormat);
        return transformer.work(obj);
    }
    setOptions(options) {
        this.options = options;
        return this;
    }
    setContext(context) {
        this.context = context;
        return this;
    }
}
exports.Transformer = Transformer;
//# sourceMappingURL=Transformer.js.map