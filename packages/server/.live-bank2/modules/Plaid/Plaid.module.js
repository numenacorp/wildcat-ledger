"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaidModule = exports.PLAID_CLIENT = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const path = require("path");
const plaid_1 = require("plaid");
const SimulatedPlaid_1 = require("./SimulatedPlaid");
exports.PLAID_CLIENT = 'PLAID_CLIENT';
let PlaidModule = class PlaidModule {
};
exports.PlaidModule = PlaidModule;
exports.PlaidModule = PlaidModule = __decorate([
    (0, common_1.Module)({
        providers: [
            {
                provide: exports.PLAID_CLIENT,
                useFactory: (configService) => {
                    if (configService.get('plaid.env') === SimulatedPlaid_1.SIMULATED_PLAID_ENV) {
                        return new SimulatedPlaid_1.SimulatedPlaid(configService.get('plaid.simulatedDir') ||
                            path.resolve(process.cwd(), '../../.local/simulated-bank'));
                    }
                    const configuration = new plaid_1.Configuration({
                        basePath: plaid_1.PlaidEnvironments[configService.get('plaid.env')],
                        baseOptions: {
                            headers: {
                                'PLAID-CLIENT-ID': configService.get('plaid.clientId'),
                                'PLAID-SECRET': configService.get('plaid.secret'),
                                'Plaid-Version': '2020-09-14',
                            },
                        },
                    });
                    return new plaid_1.PlaidApi(configuration);
                },
                inject: [config_1.ConfigService],
            },
        ],
        exports: [exports.PLAID_CLIENT],
    })
], PlaidModule);
//# sourceMappingURL=Plaid.module.js.map