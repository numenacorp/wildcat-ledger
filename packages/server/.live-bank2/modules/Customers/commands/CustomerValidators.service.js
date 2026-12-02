"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerValidators = void 0;
const constants_1 = require("../constants");
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
let CustomerValidators = class CustomerValidators {
    constructor() {
        this.validateNotAlreadyPublished = (customer) => {
            if (customer.active) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CUSTOMER_ALREADY_ACTIVE);
            }
        };
    }
};
exports.CustomerValidators = CustomerValidators;
exports.CustomerValidators = CustomerValidators = __decorate([
    (0, common_1.Injectable)()
], CustomerValidators);
//# sourceMappingURL=CustomerValidators.service.js.map