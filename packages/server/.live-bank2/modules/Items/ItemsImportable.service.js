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
exports.ItemsImportable = void 0;
const common_1 = require("@nestjs/common");
const Importable_1 = require("../Import/Importable");
const CreateItem_service_1 = require("./CreateItem.service");
const Items_constants_1 = require("./Items.constants");
const Import_decorator_1 = require("../Import/decorators/Import.decorator");
const Item_1 = require("./models/Item");
let ItemsImportable = class ItemsImportable extends Importable_1.Importable {
    constructor(createItemService) {
        super();
        this.createItemService = createItemService;
    }
    async importable(createDTO, trx) {
        await this.createItemService.createItem(createDTO, trx);
    }
    sampleData() {
        return Items_constants_1.ItemsSampleData;
    }
};
exports.ItemsImportable = ItemsImportable;
exports.ItemsImportable = ItemsImportable = __decorate([
    (0, common_1.Injectable)(),
    (0, Import_decorator_1.ImportableService)({ name: Item_1.Item.name }),
    __metadata("design:paramtypes", [CreateItem_service_1.CreateItemService])
], ItemsImportable);
//# sourceMappingURL=ItemsImportable.service.js.map