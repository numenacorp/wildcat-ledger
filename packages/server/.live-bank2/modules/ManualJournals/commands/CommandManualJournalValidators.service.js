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
exports.CommandManualJournalValidators = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const constants_1 = require("../constants");
const ServiceError_1 = require("../../Items/ServiceError");
const Account_model_1 = require("../../Accounts/models/Account.model");
const ManualJournal_1 = require("../models/ManualJournal");
const Contact_1 = require("../../Contacts/models/Contact");
let CommandManualJournalValidators = class CommandManualJournalValidators {
    constructor(accountModel, manualJournalModel, contactModel) {
        this.accountModel = accountModel;
        this.manualJournalModel = manualJournalModel;
        this.contactModel = contactModel;
        this.validateJournalNoRequireWhenAutoNotEnabled = (journalNumber) => {
            if ((0, lodash_1.isEmpty)(journalNumber)) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.MANUAL_JOURNAL_NO_REQUIRED);
            }
        };
        this.validateJournalCurrencyWithAccountsCurrency = async (manualJournalDTO, baseCurrency) => {
            const accountsIds = manualJournalDTO.entries.map((e) => e.accountId);
            const accounts = await this.accountModel()
                .query()
                .whereIn('id', accountsIds);
            const notSupportedCurrency = accounts.filter((account) => {
                if (account.currencyCode === baseCurrency ||
                    account.currencyCode === manualJournalDTO.currencyCode) {
                    return false;
                }
                return true;
            });
            if (notSupportedCurrency.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.COULD_NOT_ASSIGN_DIFFERENT_CURRENCY_TO_ACCOUNTS);
            }
        };
    }
    valdiateCreditDebitTotalEquals(manualJournalDTO) {
        const totalCredit = (0, lodash_1.round)((0, lodash_1.sumBy)(manualJournalDTO.entries, (entry) => entry.credit || 0), 2);
        const totalDebit = (0, lodash_1.round)((0, lodash_1.sumBy)(manualJournalDTO.entries, (entry) => entry.debit || 0), 2);
        if (totalCredit < 0 || totalDebit < 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_DEBIT_NOT_EQUAL_ZERO);
        }
        if (totalCredit !== totalDebit) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_DEBIT_NOT_EQUAL);
        }
    }
    async validateAccountsExistance(manualJournalDTO) {
        const manualAccountsIds = manualJournalDTO.entries.map((e) => e.accountId);
        const accounts = await this.accountModel()
            .query()
            .whereIn('id', manualAccountsIds);
        const storedAccountsIds = accounts.map((account) => account.id);
        if ((0, lodash_1.difference)(manualAccountsIds, storedAccountsIds).length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.ACCOUNTS_IDS_NOT_FOUND);
        }
    }
    async validateManualJournalNoUnique(journalNumber, notId) {
        const journals = await this.manualJournalModel()
            .query()
            .where('journal_number', journalNumber)
            .onBuild((builder) => {
            if (notId) {
                builder.whereNot('id', notId);
            }
        });
        if (journals.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.JOURNAL_NUMBER_EXISTS, 'The journal number is already exist.');
        }
    }
    async validateAccountWithContactType(entriesDTO, accountBySlug, contactType) {
        const account = await this.accountModel()
            .query()
            .findOne('slug', accountBySlug);
        const storedContacts = await this.contactModel()
            .query()
            .whereIn('id', entriesDTO
            .filter((entry) => entry.contactId)
            .map((entry) => entry.contactId));
        const storedContactsMap = new Map(storedContacts.map((contact) => [contact.id, contact]));
        const accountEntries = entriesDTO.filter((entry) => entry.accountId === account.id);
        if (accountEntries.length === 0) {
            return;
        }
        const entriesNoContact = accountEntries.filter((entry) => {
            const contact = storedContactsMap.get(entry.contactId);
            return !contact || contact.contactService !== contactType;
        });
        if (entriesNoContact.length > 0) {
            const indexes = entriesNoContact.map((e) => e.index);
            return new ServiceError_1.ServiceError(constants_1.ERRORS.ENTRIES_SHOULD_ASSIGN_WITH_CONTACT, '', {
                accountSlug: accountBySlug,
                contactType,
                indexes,
            });
        }
    }
    async dynamicValidateAccountsWithContactType(entriesDTO) {
        return Promise.all([
            this.validateAccountWithContactType(entriesDTO, 'accounts-receivable', 'customer'),
            this.validateAccountWithContactType(entriesDTO, 'accounts-payable', 'vendor'),
        ]).then((results) => {
            const metadataErrors = results
                .filter((result) => result instanceof ServiceError_1.ServiceError)
                .map((result) => result.payload);
            if (metadataErrors.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.ENTRIES_SHOULD_ASSIGN_WITH_CONTACT, '', metadataErrors);
            }
            return results;
        });
    }
    async validateContactsExistance(manualJournalDTO) {
        const entriesContactPairs = manualJournalDTO.entries.filter((entry) => entry.contactId);
        if (entriesContactPairs.length > 0) {
            const entriesContactsIds = entriesContactPairs.map((entry) => entry.contactId);
            const storedContacts = await this.contactModel()
                .query()
                .whereIn('id', entriesContactsIds);
            const storedContactsMap = new Map(storedContacts.map((contact) => [contact.id, contact]));
            const notFoundContactsIds = [];
            entriesContactPairs.forEach((contactEntry) => {
                const storedContact = storedContactsMap.get(contactEntry.contactId);
                if (!storedContact) {
                    notFoundContactsIds.push(storedContact);
                }
            });
            if (notFoundContactsIds.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CONTACTS_NOT_FOUND, '', {
                    contactsIds: notFoundContactsIds,
                });
            }
        }
    }
    validateManualJournalIsNotPublished(manualJournal) {
        if (manualJournal.publishedAt) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.MANUAL_JOURNAL_ALREADY_PUBLISHED);
        }
    }
    getNonePublishedManualJournals(manualJournals) {
        return manualJournals.filter((manualJournal) => !manualJournal.publishedAt);
    }
    getPublishedManualJournals(manualJournals) {
        return manualJournals.filter((expense) => expense.publishedAt);
    }
};
exports.CommandManualJournalValidators = CommandManualJournalValidators;
exports.CommandManualJournalValidators = CommandManualJournalValidators = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(1, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __param(2, (0, common_1.Inject)(Contact_1.Contact.name)),
    __metadata("design:paramtypes", [Function, Function, Function])
], CommandManualJournalValidators);
//# sourceMappingURL=CommandManualJournalValidators.service.js.map