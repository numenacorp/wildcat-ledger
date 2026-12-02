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
exports.PurgeTenantAbilitiesSubscriber = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const events_1 = require("../../../common/events/events");
const TenantAbilities_1 = require("../TenantAbilities");
let PurgeTenantAbilitiesSubscriber = class PurgeTenantAbilitiesSubscriber {
    constructor(clsService) {
        this.clsService = clsService;
    }
    purgeCachedAbilities() {
        const organizationId = this.clsService.get('organizationId');
        if (organizationId == null) {
            return;
        }
        (0, TenantAbilities_1.purgeTenantAbilities)(organizationId);
    }
};
exports.PurgeTenantAbilitiesSubscriber = PurgeTenantAbilitiesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.roles.onEdited),
    (0, event_emitter_1.OnEvent)(events_1.events.roles.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PurgeTenantAbilitiesSubscriber.prototype, "purgeCachedAbilities", null);
exports.PurgeTenantAbilitiesSubscriber = PurgeTenantAbilitiesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService])
], PurgeTenantAbilitiesSubscriber);
//# sourceMappingURL=PurgeTenantAbilities.subscriber.js.map