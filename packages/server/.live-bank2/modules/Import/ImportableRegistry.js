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
exports.ImportableRegistry = void 0;
const lodash_1 = require("lodash");
const Import_decorator_1 = require("./decorators/Import.decorator");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
let ImportableRegistry = class ImportableRegistry {
    constructor(moduleRef) {
        this.moduleRef = moduleRef;
    }
    async getImportable(name) {
        const _name = this.sanitizeResourceName(name);
        const importable = (0, Import_decorator_1.getImportableService)(_name);
        if (!importable) {
            throw new Error(`No importable service found for resource "${_name}". Make sure the resource has an @ImportableService decorator registered.`);
        }
        const contextId = core_1.ContextIdFactory.create();
        const importableInstance = await this.moduleRef.resolve(importable, contextId, {
            strict: false,
        });
        return importableInstance;
    }
    sanitizeResourceName(resource) {
        return (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(resource));
    }
};
exports.ImportableRegistry = ImportableRegistry;
exports.ImportableRegistry = ImportableRegistry = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.ModuleRef])
], ImportableRegistry);
//# sourceMappingURL=ImportableRegistry.js.map