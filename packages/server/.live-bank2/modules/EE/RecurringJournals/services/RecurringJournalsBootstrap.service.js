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
var RecurringJournalsBootstrap_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringJournalsBootstrap = void 0;
const common_1 = require("@nestjs/common");
const RecurringJournalsQueue_service_1 = require("./RecurringJournalsQueue.service");
let RecurringJournalsBootstrap = RecurringJournalsBootstrap_1 = class RecurringJournalsBootstrap {
    constructor(recurringJournalsQueue) {
        this.recurringJournalsQueue = recurringJournalsQueue;
        this.logger = new common_1.Logger(RecurringJournalsBootstrap_1.name);
    }
    async onApplicationBootstrap() {
        try {
            await this.recurringJournalsQueue.registerScan();
        }
        catch (error) {
            this.logger.error('Failed to register recurring journals scan job', error instanceof Error ? error.stack : String(error));
        }
    }
};
exports.RecurringJournalsBootstrap = RecurringJournalsBootstrap;
exports.RecurringJournalsBootstrap = RecurringJournalsBootstrap = RecurringJournalsBootstrap_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [RecurringJournalsQueue_service_1.RecurringJournalsQueue])
], RecurringJournalsBootstrap);
//# sourceMappingURL=RecurringJournalsBootstrap.service.js.map