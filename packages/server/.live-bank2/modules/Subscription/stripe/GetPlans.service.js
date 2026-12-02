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
exports.GetPlansService = void 0;
const common_1 = require("@nestjs/common");
const Plan_1 = require("../models/Plan");
const format_number_1 = require("../../../utils/format-number");
let GetPlansService = class GetPlansService {
    constructor(planModel) {
        this.planModel = planModel;
    }
    async getPlans() {
        const plans = await this.planModel
            .query()
            .where('active', true)
            .where('price', '>', 0)
            .whereNotNull('familySlug')
            .orderBy([
            { column: 'index', order: 'asc' },
            { column: 'id', order: 'asc' },
        ]);
        const groups = new Map();
        for (const plan of plans) {
            const familySlug = plan.familySlug || plan.slug;
            const group = groups.get(familySlug) || {
                slug: familySlug,
                name: plan.name,
                description: plan.desc || '',
                features: this.parseFeatures(plan.features),
                featured: !!plan.isFeatured,
                prices: [],
            };
            group.prices.push({
                slug: plan.slug,
                interval: plan.invoiceInterval || 'month',
                intervalCount: Number(plan.invoicePeriod) || 1,
                amount: Number(plan.price),
                amountFormatted: (0, format_number_1.formatNumber)(plan.price, {
                    currencyCode: plan.currency,
                    money: true,
                    precision: 0,
                }),
                priceLabel: plan.invoiceInterval === 'year' ? 'Per year' : 'Per month',
            });
            groups.set(familySlug, group);
        }
        return Array.from(groups.values());
    }
    parseFeatures(features) {
        if (!features)
            return [];
        if (Array.isArray(features))
            return features;
        if (typeof features === 'string') {
            try {
                const parsed = JSON.parse(features);
                return Array.isArray(parsed) ? parsed : [];
            }
            catch {
                return [];
            }
        }
        return [];
    }
};
exports.GetPlansService = GetPlansService;
exports.GetPlansService = GetPlansService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Plan_1.Plan.name)),
    __metadata("design:paramtypes", [Object])
], GetPlansService);
//# sourceMappingURL=GetPlans.service.js.map