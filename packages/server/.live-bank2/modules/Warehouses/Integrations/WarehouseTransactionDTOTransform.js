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
exports.WarehouseTransactionDTOTransform = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const WarehousesSettings_1 = require("../WarehousesSettings");
let WarehouseTransactionDTOTransform = class WarehouseTransactionDTOTransform {
    constructor(warehousesSettings) {
        this.warehousesSettings = warehousesSettings;
        this.excludeDTOWarehouseIdWhenInactive = async (DTO) => {
            const isActive = await this.warehousesSettings.isMultiWarehousesActive();
            return !isActive ? (0, lodash_1.omit)(DTO, ['warehouseId']) : DTO;
        };
        this.transformDTO = async (DTO) => {
            return this.excludeDTOWarehouseIdWhenInactive(DTO);
        };
    }
};
exports.WarehouseTransactionDTOTransform = WarehouseTransactionDTOTransform;
exports.WarehouseTransactionDTOTransform = WarehouseTransactionDTOTransform = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [WarehousesSettings_1.WarehousesSettings])
], WarehouseTransactionDTOTransform);
//# sourceMappingURL=WarehouseTransactionDTOTransform.js.map