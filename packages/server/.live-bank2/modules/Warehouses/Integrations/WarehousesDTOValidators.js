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
exports.WarehousesDTOValidators = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const ValidateWarehouseExistance_1 = require("./ValidateWarehouseExistance");
const WarehousesSettings_1 = require("../WarehousesSettings");
let WarehousesDTOValidators = class WarehousesDTOValidators {
    constructor(validateWarehouseExistanceService, warehousesSettings) {
        this.validateWarehouseExistanceService = validateWarehouseExistanceService;
        this.warehousesSettings = warehousesSettings;
        this.validateDTOWarehouseExistance = async (DTO) => {
            this.validateWarehouseExistanceService.validateWarehouseIdExistance(DTO, DTO.entries);
            if (DTO.warehouseId) {
                this.validateWarehouseExistanceService.validateWarehouseExistance(DTO.warehouseId);
            }
            if (!(0, lodash_1.isEmpty)(DTO.entries)) {
                await this.validateWarehouseExistanceService.validateItemEntriesWarehousesExistance(DTO.entries);
            }
        };
        this.validateDTOWarehouseWhenActive = async (DTO) => {
            const isActive = await this.warehousesSettings.isMultiWarehousesActive();
            if (!isActive)
                return;
            return this.validateDTOWarehouseExistance(DTO);
        };
    }
};
exports.WarehousesDTOValidators = WarehousesDTOValidators;
exports.WarehousesDTOValidators = WarehousesDTOValidators = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ValidateWarehouseExistance_1.ValidateWarehouseExistance,
        WarehousesSettings_1.WarehousesSettings])
], WarehousesDTOValidators);
//# sourceMappingURL=WarehousesDTOValidators.js.map