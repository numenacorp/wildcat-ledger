"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelHasRelationsFilter = void 0;
const common_1 = require("@nestjs/common");
const ModelHasRelations_exception_1 = require("../exceptions/ModelHasRelations.exception");
let ModelHasRelationsFilter = class ModelHasRelationsFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const status = common_1.HttpStatus.CONFLICT;
        response.status(status).json({
            errors: [
                {
                    statusCode: status,
                    type: exception.type || 'MODEL_HAS_RELATIONS',
                    message: exception.message,
                },
            ],
        });
    }
};
exports.ModelHasRelationsFilter = ModelHasRelationsFilter;
exports.ModelHasRelationsFilter = ModelHasRelationsFilter = __decorate([
    (0, common_1.Catch)(ModelHasRelations_exception_1.ModelHasRelationsError)
], ModelHasRelationsFilter);
//# sourceMappingURL=model-has-relations.filter.js.map