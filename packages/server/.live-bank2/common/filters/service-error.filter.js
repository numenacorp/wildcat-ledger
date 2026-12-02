"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceErrorFilter = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../modules/Items/ServiceError");
let ServiceErrorFilter = class ServiceErrorFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const status = exception.getStatus();
        response.status(status).json({
            errors: [
                {
                    statusCode: status,
                    type: exception.errorType,
                    message: exception.message,
                    payload: exception.payload,
                },
            ],
        });
    }
};
exports.ServiceErrorFilter = ServiceErrorFilter;
exports.ServiceErrorFilter = ServiceErrorFilter = __decorate([
    (0, common_1.Catch)(ServiceError_1.ServiceError)
], ServiceErrorFilter);
//# sourceMappingURL=service-error.filter.js.map