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
exports.ContactsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const GetContactsAutoCompleteQuery_dto_1 = require("./dtos/GetContactsAutoCompleteQuery.dto");
const ContactAutoCompleteItem_dto_1 = require("./dtos/ContactAutoCompleteItem.dto");
const ContactResponse_dto_1 = require("./dtos/ContactResponse.dto");
const GetAutoCompleteContacts_service_1 = require("./queries/GetAutoCompleteContacts.service");
const GetContact_service_1 = require("./queries/GetContact.service");
const ActivateContact_service_1 = require("./commands/ActivateContact.service");
const InactivateContact_service_1 = require("./commands/InactivateContact.service");
let ContactsController = class ContactsController {
    constructor(getAutoCompleteService, getContactService, activateContactService, inactivateContactService) {
        this.getAutoCompleteService = getAutoCompleteService;
        this.getContactService = getContactService;
        this.activateContactService = activateContactService;
        this.inactivateContactService = inactivateContactService;
    }
    getAutoComplete(query) {
        return this.getAutoCompleteService.autocompleteContacts(query);
    }
    getContact(contactId) {
        return this.getContactService.getContact(contactId);
    }
    async activateContact(contactId) {
        await this.activateContactService.activateContact(contactId);
        return { id: contactId, activated: true };
    }
    async inactivateContact(contactId) {
        await this.inactivateContactService.inactivateContact(contactId);
        return { id: contactId, inactivated: true };
    }
};
exports.ContactsController = ContactsController;
__decorate([
    (0, common_1.Get)('auto-complete'),
    (0, swagger_1.ApiOperation)({ summary: 'Get the auto-complete contacts' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Contacts auto-complete list.',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(ContactAutoCompleteItem_dto_1.ContactAutoCompleteItemDto) },
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetContactsAutoCompleteQuery_dto_1.GetContactsAutoCompleteQuery]),
    __metadata("design:returntype", void 0)
], ContactsController.prototype, "getAutoComplete", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get contact by ID (customer or vendor)' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, description: 'Contact ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Contact details (under "customer" key for form/duplicate use)',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(ContactResponse_dto_1.ContactResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ContactsController.prototype, "getContact", null);
__decorate([
    (0, common_1.Patch)(':id/activate'),
    (0, swagger_1.ApiOperation)({ summary: 'Activate a contact' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: 'number', description: 'Contact ID' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ContactsController.prototype, "activateContact", null);
__decorate([
    (0, common_1.Patch)(':id/inactivate'),
    (0, swagger_1.ApiOperation)({ summary: 'Inactivate a contact' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: 'number', description: 'Contact ID' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ContactsController.prototype, "inactivateContact", null);
exports.ContactsController = ContactsController = __decorate([
    (0, common_1.Controller)('contacts'),
    (0, swagger_1.ApiTags)('Contacts'),
    (0, swagger_1.ApiExtraModels)(ContactAutoCompleteItem_dto_1.ContactAutoCompleteItemDto, ContactResponse_dto_1.ContactResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [GetAutoCompleteContacts_service_1.GetAutoCompleteContactsService,
        GetContact_service_1.GetContactService,
        ActivateContact_service_1.ActivateContactService,
        InactivateContact_service_1.InactivateContactService])
], ContactsController);
//# sourceMappingURL=Contacts.controller.js.map