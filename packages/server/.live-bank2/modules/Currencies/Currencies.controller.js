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
exports.CurrenciesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const CurrenciesApplication_service_1 = require("./CurrenciesApplication.service");
const CreateCurrency_dto_1 = require("./dtos/CreateCurrency.dto");
const EditCurrency_dto_1 = require("./dtos/EditCurrency.dto");
const CurrencyResponse_dto_1 = require("./dtos/CurrencyResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
let CurrenciesController = class CurrenciesController {
    constructor(currenciesApp) {
        this.currenciesApp = currenciesApp;
    }
    create(dto) {
        return this.currenciesApp.createCurrency(dto);
    }
    edit(id, dto) {
        return this.currenciesApp.editCurrency(id, dto);
    }
    delete(code) {
        return this.currenciesApp.deleteCurrency(code);
    }
    findAll() {
        return this.currenciesApp.getCurrencies();
    }
    findOne(currencyCode) {
        return this.currenciesApp.getCurrency(currencyCode);
    }
};
exports.CurrenciesController = CurrenciesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new currency' }),
    (0, swagger_1.ApiBody)({ type: CreateCurrency_dto_1.CreateCurrencyDto }),
    (0, swagger_1.ApiCreatedResponse)({
        description: 'The currency has been successfully created.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(CurrencyResponse_dto_1.CurrencyResponseDto),
        },
    }),
    (0, swagger_1.ApiBadRequestResponse)({ description: 'Invalid input data.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateCurrency_dto_1.CreateCurrencyDto]),
    __metadata("design:returntype", void 0)
], CurrenciesController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Edit an existing currency' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, description: 'Currency ID' }),
    (0, swagger_1.ApiBody)({ type: EditCurrency_dto_1.EditCurrencyDto }),
    (0, swagger_1.ApiOkResponse)({
        description: 'The currency has been successfully updated.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(CurrencyResponse_dto_1.CurrencyResponseDto),
        },
    }),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Currency not found.' }),
    (0, swagger_1.ApiBadRequestResponse)({ description: 'Invalid input data.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, EditCurrency_dto_1.EditCurrencyDto]),
    __metadata("design:returntype", void 0)
], CurrenciesController.prototype, "edit", null);
__decorate([
    (0, common_1.Delete)(':code'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a currency by code' }),
    (0, swagger_1.ApiParam)({ name: 'code', type: String, description: 'Currency code' }),
    (0, swagger_1.ApiOkResponse)({ description: 'The currency has been successfully deleted.' }),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Currency not found.' }),
    __param(0, (0, common_1.Param)('code')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CurrenciesController.prototype, "delete", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all currencies' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'List of all currencies.',
        schema: {
            type: 'array',
            items: {
                $ref: (0, swagger_1.getSchemaPath)(CurrencyResponse_dto_1.CurrencyResponseDto),
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CurrenciesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':currencyCode'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a currency by code' }),
    (0, swagger_1.ApiParam)({
        name: 'currencyCode',
        type: String,
        description: 'Currency code',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'The currency details.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(CurrencyResponse_dto_1.CurrencyResponseDto),
        },
    }),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Currency not found.' }),
    __param(0, (0, common_1.Param)('currencyCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CurrenciesController.prototype, "findOne", null);
exports.CurrenciesController = CurrenciesController = __decorate([
    (0, swagger_1.ApiTags)('Currencies'),
    (0, common_1.Controller)('/currencies'),
    (0, swagger_1.ApiExtraModels)(CurrencyResponse_dto_1.CurrencyResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [CurrenciesApplication_service_1.CurrenciesApplication])
], CurrenciesController);
//# sourceMappingURL=Currencies.controller.js.map