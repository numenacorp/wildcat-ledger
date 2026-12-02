"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MiscellaneousModule = void 0;
const common_1 = require("@nestjs/common");
const GetDateFormats_service_1 = require("./queries/GetDateFormats.service");
const Miscellaneous_controller_1 = require("./Miscellaneous.controller");
let MiscellaneousModule = class MiscellaneousModule {
};
exports.MiscellaneousModule = MiscellaneousModule;
exports.MiscellaneousModule = MiscellaneousModule = __decorate([
    (0, common_1.Module)({
        providers: [GetDateFormats_service_1.GetDateFormatsService],
        exports: [GetDateFormats_service_1.GetDateFormatsService],
        controllers: [Miscellaneous_controller_1.MiscellaneousController],
    })
], MiscellaneousModule);
//# sourceMappingURL=Miscellaneous.module.js.map