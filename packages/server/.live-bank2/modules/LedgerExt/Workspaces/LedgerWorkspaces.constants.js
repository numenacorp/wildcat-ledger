"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_BUILD_WAIT_MS = exports.WORKSPACE_SETTINGS = exports.ReportingBasis = exports.WorkspaceStatus = exports.WORKSPACE_ERRORS = void 0;
exports.WORKSPACE_ERRORS = {
    WORKSPACE_NOT_FOUND: 'WORKSPACE_NOT_FOUND',
    WORKSPACE_INACTIVE: 'WORKSPACE_INACTIVE',
    WORKSPACE_NOT_READY: 'WORKSPACE_NOT_READY',
    WORKSPACE_BUILD_FAILED: 'WORKSPACE_BUILD_FAILED',
};
var WorkspaceStatus;
(function (WorkspaceStatus) {
    WorkspaceStatus["Building"] = "building";
    WorkspaceStatus["Ready"] = "ready";
    WorkspaceStatus["Failed"] = "failed";
})(WorkspaceStatus || (exports.WorkspaceStatus = WorkspaceStatus = {}));
var ReportingBasis;
(function (ReportingBasis) {
    ReportingBasis["Accrual"] = "accrual";
    ReportingBasis["Cash"] = "cash";
})(ReportingBasis || (exports.ReportingBasis = ReportingBasis = {}));
exports.WORKSPACE_SETTINGS = {
    PROVISIONED: 'workspace_provisioned',
    GENERIC_ITEM_ID: 'generic_item_id',
    PLACEHOLDER_CUSTOMER_ID: 'placeholder_customer_id',
    PLACEHOLDER_VENDOR_ID: 'placeholder_vendor_id',
};
exports.DEFAULT_BUILD_WAIT_MS = 20_000;
//# sourceMappingURL=LedgerWorkspaces.constants.js.map