"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkspaceTransformer = void 0;
const Transformer_1 = require("../../../Transformer/Transformer");
const format_number_1 = require("../../../../utils/format-number");
class WorkspaceTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'organizationId',
                'isReady',
                'isBuildRunning',
                'isDeleting',
                'isActive',
                'buildJobId',
                'metadata',
                'isDefault',
                'totalIncome',
                'totalExpenses',
                'totalAssets',
                'totalLiabilities',
                'formattedTotalAssets',
                'formattedTotalLiabilities',
            ];
        };
        this.organizationId = (membership) => {
            return membership.tenant?.organizationId;
        };
        this.isReady = (membership) => {
            return membership.tenant?.isReady ?? false;
        };
        this.isBuildRunning = (membership) => {
            return membership.tenant?.isBuildRunning ?? false;
        };
        this.isDeleting = (membership) => {
            return membership.tenant?.isDeleting ?? false;
        };
        this.isActive = (membership) => {
            return membership.tenant?.isActive ?? false;
        };
        this.buildJobId = (membership) => {
            return membership.tenant?.buildJobId ?? undefined;
        };
        this.metadata = (membership) => {
            const metadata = membership.tenant?.metadata;
            if (!metadata)
                return undefined;
            const organizationId = membership.tenant?.organizationId;
            const logoUri = organizationId
                ? this.options?.logoUris?.[organizationId]
                : null;
            return {
                name: metadata.name,
                baseCurrency: metadata.baseCurrency,
                industry: metadata.industry,
                location: metadata.location,
                timezone: metadata.timezone,
                language: metadata.language,
                logoKey: metadata.logoKey || null,
                logoUri,
            };
        };
        this.isDefault = (membership) => {
            const defaultTenantId = this.options?.defaultTenantId;
            if (!defaultTenantId)
                return false;
            return membership.tenantId === defaultTenantId;
        };
        this.totalIncome = () => {
            return undefined;
        };
        this.totalExpenses = () => {
            return undefined;
        };
        this.totalAssets = (membership) => {
            return this.getOrgFinancialTotals(membership)?.totalAssets;
        };
        this.totalLiabilities = (membership) => {
            return this.getOrgFinancialTotals(membership)?.totalLiabilities;
        };
        this.formattedTotalAssets = (membership) => {
            const totals = this.getOrgFinancialTotals(membership);
            if (!totals)
                return '-';
            const currencyCode = membership.tenant?.metadata?.baseCurrency;
            return (0, format_number_1.formatNumber)(totals.totalAssets, { currencyCode });
        };
        this.formattedTotalLiabilities = (membership) => {
            const totals = this.getOrgFinancialTotals(membership);
            if (!totals)
                return '-';
            const currencyCode = membership.tenant?.metadata?.baseCurrency;
            return (0, format_number_1.formatNumber)(totals.totalLiabilities, { currencyCode });
        };
        this.transform = (membership) => {
            return {
                organizationId: this.organizationId(membership),
                isReady: this.isReady(membership),
                isBuildRunning: this.isBuildRunning(membership),
                isDeleting: this.isDeleting(membership),
                isActive: this.isActive(membership),
                buildJobId: this.buildJobId(membership),
                role: membership.role,
                isDefault: this.isDefault(membership),
                metadata: this.metadata(membership),
                totalIncome: this.totalIncome(),
                totalExpenses: this.totalExpenses(),
                totalAssets: this.totalAssets(membership),
                totalLiabilities: this.totalLiabilities(membership),
                formattedTotalAssets: this.formattedTotalAssets(membership),
                formattedTotalLiabilities: this.formattedTotalLiabilities(membership),
            };
        };
        this.work = (object) => {
            if (Array.isArray(object)) {
                const transformed = object.map((item) => this.transform(item));
                return this.postCollectionTransform(transformed);
            }
            return this.transform(object);
        };
        this.postCollectionTransform = (workspaces) => {
            let result = workspaces;
            if (!this.options?.includeInactive) {
                result = result.filter((w) => w.isActive);
            }
            return result.sort((a, b) => {
                const currentOrganizationId = this.options
                    ?.currentOrganizationId;
                if (currentOrganizationId) {
                    if (a.organizationId === currentOrganizationId)
                        return -1;
                    if (b.organizationId === currentOrganizationId)
                        return 1;
                }
                return (a.metadata?.name || a.organizationId).localeCompare(b.metadata?.name || b.organizationId);
            });
        };
    }
    getOrgFinancialTotals(membership) {
        const organizationId = membership.tenant?.organizationId;
        if (!organizationId)
            return undefined;
        return this.options?.financialTotals?.get?.(organizationId);
    }
}
exports.WorkspaceTransformer = WorkspaceTransformer;
//# sourceMappingURL=WorkspaceTransformer.js.map