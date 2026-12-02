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
exports.FeaturesManager = void 0;
const common_1 = require("@nestjs/common");
const FeaturesSettingsDriver_1 = require("./FeaturesSettingsDriver");
let FeaturesManager = class FeaturesManager {
    constructor(drive) {
        this.drive = drive;
    }
    turnOn(feature) {
        return this.drive.turnOn(feature);
    }
    turnOff(feature) {
        return this.drive.turnOff(feature);
    }
    async accessible(feature) {
        return this.drive.accessible(feature);
    }
    async all() {
        return this.drive.all();
    }
};
exports.FeaturesManager = FeaturesManager;
exports.FeaturesManager = FeaturesManager = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [FeaturesSettingsDriver_1.FeaturesSettingsDriver])
], FeaturesManager);
//# sourceMappingURL=FeaturesManager.js.map