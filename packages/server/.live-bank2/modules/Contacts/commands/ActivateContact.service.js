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
exports.ActivateContactService = void 0;
const ServiceError_1 = require("../../Items/ServiceError");
const Contact_1 = require("../models/Contact");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const Contacts_constants_1 = require("../Contacts.constants");
const events_1 = require("../../../common/events/events");
let ActivateContactService = class ActivateContactService {
    constructor(contactModel, eventEmitter) {
        this.contactModel = contactModel;
        this.eventEmitter = eventEmitter;
    }
    async activateContact(contactId) {
        const contact = await this.contactModel()
            .query()
            .findById(contactId)
            .throwIfNotFound();
        if (contact.active) {
            throw new ServiceError_1.ServiceError(Contacts_constants_1.ERRORS.CONTACT_ALREADY_ACTIVE);
        }
        await this.contactModel()
            .query()
            .findById(contactId)
            .update({ active: true });
        await this.eventEmitter.emitAsync(events_1.events.contacts.onActivated, {
            contactId,
            contact,
        });
    }
};
exports.ActivateContactService = ActivateContactService;
exports.ActivateContactService = ActivateContactService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Contact_1.Contact.name)),
    __metadata("design:paramtypes", [Function, event_emitter_1.EventEmitter2])
], ActivateContactService);
//# sourceMappingURL=ActivateContact.service.js.map