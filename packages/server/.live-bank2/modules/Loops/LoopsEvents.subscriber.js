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
exports.LoopsEventsSubscriber = void 0;
const axios_1 = require("axios");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const SystemUser_1 = require("../System/models/SystemUser");
const events_1 = require("../../common/events/events");
let LoopsEventsSubscriber = class LoopsEventsSubscriber {
    constructor(configService, systemUserModel) {
        this.configService = configService;
        this.systemUserModel = systemUserModel;
    }
    async triggerEventOnSignupVerified({ email, userId, }) {
        const apiKey = this.configService.get('loops.apiKey');
        if (!apiKey) {
            return;
        }
        const user = await this.systemUserModel.query().findById(userId);
        const options = {
            method: 'POST',
            url: 'https://app.loops.so/api/v1/events/send',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            data: {
                email,
                userId,
                firstName: user.firstName,
                lastName: user.lastName,
                eventName: 'USER_VERIFIED',
                eventProperties: {},
                mailingLists: {},
            },
        };
        await (0, axios_1.default)(options);
    }
};
exports.LoopsEventsSubscriber = LoopsEventsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.auth.signUpConfirmed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], LoopsEventsSubscriber.prototype, "triggerEventOnSignupVerified", null);
exports.LoopsEventsSubscriber = LoopsEventsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [config_1.ConfigService, Object])
], LoopsEventsSubscriber);
//# sourceMappingURL=LoopsEvents.subscriber.js.map