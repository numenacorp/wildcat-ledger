"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostHogModule = void 0;
const common_1 = require("@nestjs/common");
const posthog_node_1 = require("posthog-node");
const EventTracker_service_1 = require("./EventTracker.service");
const config_1 = require("@nestjs/config");
const PostHog_constants_1 = require("./PostHog.constants");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
let PostHogModule = class PostHogModule {
};
exports.PostHogModule = PostHogModule;
exports.PostHogModule = PostHogModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule],
        providers: [
            EventTracker_service_1.EventTrackerService,
            {
                provide: PostHog_constants_1.POSTHOG_PROVIDER,
                useFactory: (configService) => {
                    if (configService.get('posthog.apiKey')) {
                        return new posthog_node_1.PostHog(configService.get('posthog.apiKey'), {
                            host: configService.get('posthog.host'),
                        });
                    }
                    return null;
                },
                inject: [config_1.ConfigService],
            },
        ],
        exports: [EventTracker_service_1.EventTrackerService, PostHog_constants_1.POSTHOG_PROVIDER],
    })
], PostHogModule);
//# sourceMappingURL=postHog.module.js.map