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
exports.ProvisionWorkspaceService = void 0;
const markedAccounts_1 = require("../Accounts/markedAccounts");
const ExtMarkedAccounts_service_1 = require("../Accounts/ExtMarkedAccounts.service");
const crypto_1 = require("crypto");
const common_1 = require("@nestjs/common");
const CreateAccount_service_1 = require("../../Accounts/CreateAccount.service");
const CreateItem_service_1 = require("../../Items/CreateItem.service");
const CreateCustomer_service_1 = require("../../Customers/commands/CreateCustomer.service");
const CreateVendor_service_1 = require("../../Vendors/commands/CreateVendor.service");
const SettingsApplication_service_1 = require("../../Settings/SettingsApplication.service");
const Features_1 = require("../../../common/types/Features");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const dbErrors_1 = require("../common/dbErrors");
const ExtSettings_service_1 = require("../common/ExtSettings.service");
const ExtMetadata_service_1 = require("../common/ExtMetadata.service");
const ExtServiceLocator_service_1 = require("../common/ExtServiceLocator.service");
const ExtAccountTree_service_1 = require("../Accounts/ExtAccountTree.service");
const chart_1 = require("../Accounts/chart");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const LedgerWorkspaces_constants_1 = require("./LedgerWorkspaces.constants");
const SETTINGS_TABLE = 'ext_settings';
const GENERIC_ITEM_SELL_ACCOUNT = 'sales-of-service-income';
const GENERIC_ITEM_COST_ACCOUNT = 'cost-of-goods-sold';
let ProvisionWorkspaceService = class ProvisionWorkspaceService {
    constructor(uow, settings, metadata, tree, locator, marked) {
        this.uow = uow;
        this.settings = settings;
        this.metadata = metadata;
        this.tree = tree;
        this.locator = locator;
        this.marked = marked;
    }
    async provision(input) {
        const provisioned = await this.uow.withTransaction(async (trx) => {
            if (!(await this.claim(trx)))
                return false;
            await this.createChart(input.accounts ?? null, trx);
            await this.createHelperRecords(input.baseCurrency, trx);
            return true;
        });
        if (!provisioned)
            return;
        const settingsApplication = await this.locator.resolve(SettingsApplication_service_1.SettingsApplicationService);
        await settingsApplication.saveSettings({
            options: [
                { group: 'features', key: Features_1.Features.TRACKING_CATEGORIES, value: true },
            ],
        });
    }
    async isProvisioned() {
        return (await this.settings.get(LedgerWorkspaces_constants_1.WORKSPACE_SETTINGS.PROVISIONED)) === true;
    }
    async claim(trx) {
        try {
            await trx(SETTINGS_TABLE).insert({
                key: LedgerWorkspaces_constants_1.WORKSPACE_SETTINGS.PROVISIONED,
                value: 'true',
            });
            return true;
        }
        catch (error) {
            if ((0, dbErrors_1.isDuplicateKey)(error))
                return false;
            throw error;
        }
    }
    async createChart(accounts, trx) {
        const seeded = await trx('accounts').select('id', 'name', 'code', 'slug', 'accountType');
        if (!accounts) {
            for (const account of seeded) {
                await this.tree.register({
                    accountId: account.id,
                    parentAccountId: null,
                    name: account.name,
                    code: account.code || null,
                }, trx);
            }
            return;
        }
        const createAccount = await this.locator.resolve(CreateAccount_service_1.CreateAccountService);
        const idByCode = new Map();
        const usedSeededIds = new Set();
        for (const entry of (0, chart_1.parentsFirst)(accounts)) {
            const match = seeded.find((account) => entry.slug
                ? account.slug === entry.slug &&
                    account.accountType === entry.accountType
                : chart_1.SINGLE_ACCOUNT_TYPES.includes(entry.accountType) &&
                    account.accountType === entry.accountType);
            let accountId;
            if (match && !usedSeededIds.has(match.id)) {
                accountId = match.id;
                usedSeededIds.add(match.id);
            }
            else {
                const created = await createAccount.createAccount({
                    name: this.tree.internalName(entry.name, entry.code, this.token()),
                    accountType: entry.accountType,
                    description: entry.description ?? undefined,
                }, trx);
                accountId = created.id;
            }
            idByCode.set(entry.code, accountId);
            await this.tree.register({
                accountId,
                parentAccountId: entry.parentCode
                    ? (idByCode.get(entry.parentCode) ?? null)
                    : null,
                name: entry.name,
                code: entry.code,
                isTypeRoot: Boolean(entry.typeRoot),
            }, trx);
            await this.metadata.set(LedgerExt_constants_1.ExtRecordKind.Account, accountId, entry.metadata ?? undefined, trx);
            if ((0, markedAccounts_1.isMarkedAccountSlug)(entry.slug)) {
                await this.marked.mark(entry.slug, accountId, trx);
            }
        }
        for (const type of chart_1.SINGLE_ACCOUNT_TYPES) {
            const account = seeded.find((a) => a.accountType === type);
            if (account && !usedSeededIds.has(account.id)) {
                await this.tree.register({
                    accountId: account.id,
                    parentAccountId: null,
                    name: account.name,
                    code: null,
                }, trx);
            }
        }
    }
    async createHelperRecords(baseCurrency, trx) {
        const sellAccount = await trx('accounts')
            .where({ slug: GENERIC_ITEM_SELL_ACCOUNT })
            .first();
        const costAccount = await trx('accounts')
            .where({ slug: GENERIC_ITEM_COST_ACCOUNT })
            .first();
        const createItem = await this.locator.resolve(CreateItem_service_1.CreateItemService);
        const itemId = await createItem.createItem({
            name: 'Line',
            type: 'service',
            sellable: true,
            purchasable: true,
            sellAccountId: sellAccount.id,
            costAccountId: costAccount.id,
        }, trx);
        const createCustomer = await this.locator.resolve(CreateCustomer_service_1.CreateCustomer);
        const customer = await createCustomer.createCustomer({
            customerType: 'business',
            displayName: 'Unassigned Customer',
            currencyCode: baseCurrency,
        }, trx);
        const createVendor = await this.locator.resolve(CreateVendor_service_1.CreateVendorService);
        const vendor = await createVendor.createVendor({
            displayName: 'Unassigned Vendor',
            currencyCode: baseCurrency,
        }, trx);
        await this.settings.set(LedgerWorkspaces_constants_1.WORKSPACE_SETTINGS.GENERIC_ITEM_ID, itemId, trx);
        await this.settings.set(LedgerWorkspaces_constants_1.WORKSPACE_SETTINGS.PLACEHOLDER_CUSTOMER_ID, customer.id, trx);
        await this.settings.set(LedgerWorkspaces_constants_1.WORKSPACE_SETTINGS.PLACEHOLDER_VENDOR_ID, vendor.id, trx);
    }
    token() {
        return (0, crypto_1.randomBytes)(4).toString('hex');
    }
};
exports.ProvisionWorkspaceService = ProvisionWorkspaceService;
exports.ProvisionWorkspaceService = ProvisionWorkspaceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ExtUnitOfWork_service_1.ExtUnitOfWork,
        ExtSettings_service_1.ExtSettingsService,
        ExtMetadata_service_1.ExtMetadataService,
        ExtAccountTree_service_1.ExtAccountTreeService,
        ExtServiceLocator_service_1.ExtServiceLocator,
        ExtMarkedAccounts_service_1.ExtMarkedAccountsService])
], ProvisionWorkspaceService);
//# sourceMappingURL=ProvisionWorkspace.service.js.map