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
exports.LedgerWorkspaceGuard = void 0;
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const ExtAudit_service_1 = require("../common/ExtAudit.service");
const LedgerWorkspaces_service_1 = require("./LedgerWorkspaces.service");
let LedgerWorkspaceGuard = class LedgerWorkspaceGuard {
    constructor(workspaces, cls) {
        this.workspaces = workspaces;
        this.cls = cls;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const organizationId = request.headers['organization-id'];
        await this.workspaces.requireUsable(String(organizationId ?? ''));
        const actor = request.headers[ExtAudit_service_1.ACTOR_HEADER];
        if (typeof actor === 'string' && actor.trim() !== '') {
            this.cls.set(ExtAudit_service_1.ACTOR_CLS_KEY, actor.trim().slice(0, ExtAudit_service_1.ACTOR_MAX_LENGTH));
        }
        return true;
    }
};
exports.LedgerWorkspaceGuard = LedgerWorkspaceGuard;
exports.LedgerWorkspaceGuard = LedgerWorkspaceGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [LedgerWorkspaces_service_1.LedgerWorkspacesService,
        nestjs_cls_1.ClsService])
], LedgerWorkspaceGuard);
//# sourceMappingURL=LedgerWorkspace.guard.js.map