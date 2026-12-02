"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantsSeedLatestCommand = void 0;
const nest_commander_1 = require("nest-commander");
let TenantsSeedLatestCommand = class TenantsSeedLatestCommand extends nest_commander_1.CommandRunner {
    async run() {
        console.log('Tenants seeding with latest data - No operation performed');
    }
};
exports.TenantsSeedLatestCommand = TenantsSeedLatestCommand;
exports.TenantsSeedLatestCommand = TenantsSeedLatestCommand = __decorate([
    (0, nest_commander_1.Command)({
        name: 'tenants:seed:latest',
        description: 'Seed all tenant databases with the latest data',
    })
], TenantsSeedLatestCommand);
//# sourceMappingURL=TenantsSeedLatest.command.js.map