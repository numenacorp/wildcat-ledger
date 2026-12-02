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
exports.StripeSyncPlansCommand = void 0;
const nest_commander_1 = require("nest-commander");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const stripe_1 = require("stripe");
const BaseCommand_1 = require("./BaseCommand");
const plan_sync_util_1 = require("../../Subscription/stripe/plan-sync.util");
const STRIPE_API_VERSION = '2024-06-20';
let StripeSyncPlansCommand = class StripeSyncPlansCommand extends BaseCommand_1.BaseCommand {
    constructor(configService) {
        super(configService);
    }
    async run() {
        const secretKey = this.configService.get('stripeBilling.secretKey');
        if (!secretKey) {
            this.exit('Stripe billing secret key is not configured. Set STRIPE_BILLING_SECRET_KEY.');
        }
        const stripe = new stripe_1.default(secretKey, { apiVersion: STRIPE_API_VERSION });
        const knex = this.initSystemKnex();
        const plans = await knex('subscription_plans')
            .where('active', true)
            .where('price', '>', 0)
            .whereNotNull('family_slug')
            .orderBy('id');
        let synced = 0;
        for (const plan of plans) {
            try {
                const { productId, priceId } = await (0, plan_sync_util_1.ensureStripeProductAndPrice)(stripe, plan);
                await knex('subscription_plans').where('id', plan.id).update({
                    stripe_product_id: productId,
                    stripe_price_id: priceId,
                });
                this.log(`Synced ${plan.slug} -> ${productId} / ${priceId}`);
                synced++;
            }
            catch (error) {
                this.exit(`Failed to sync plan ${plan.slug}: ${error.message}`);
            }
        }
        this.success(`Synced ${synced} subscription plans with Stripe.`);
    }
};
exports.StripeSyncPlansCommand = StripeSyncPlansCommand;
exports.StripeSyncPlansCommand = StripeSyncPlansCommand = __decorate([
    (0, common_1.Injectable)(),
    (0, nest_commander_1.Command)({
        name: 'stripe:sync-plans',
        description: 'Provision Stripe products and prices for the Bigcapital Cloud plan catalog.',
    }),
    __metadata("design:paramtypes", [config_1.ConfigService])
], StripeSyncPlansCommand);
//# sourceMappingURL=StripeSyncPlans.command.js.map