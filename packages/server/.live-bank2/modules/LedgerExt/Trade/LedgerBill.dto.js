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
exports.LedgerCreditNoteDto = exports.LedgerInvoiceApplicationDto = exports.LedgerBillApplicationDto = exports.ListLedgerPaymentsQueryDto = exports.ListLedgerCreditNotesQueryDto = exports.ListLedgerVendorCreditsQueryDto = exports.LedgerInvoicePaymentDto = exports.LedgerInvoiceAllocationDto = exports.ListLedgerInvoicesQueryDto = exports.LedgerInvoiceDto = exports.LedgerBillPaymentDto = exports.LedgerBillAllocationDto = exports.ListLedgerBillsQueryDto = exports.LedgerBillDto = exports.LedgerBillEntryDto = exports.MONEY_PATTERN = exports.SIGNED_DECIMAL_PATTERN = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const LedgerManualJournal_dto_1 = require("../ManualJournals/LedgerManualJournal.dto");
const trade_constants_1 = require("./trade.constants");
exports.SIGNED_DECIMAL_PATTERN = /^-?\d{1,12}(\.\d{1,6})?$/;
exports.MONEY_PATTERN = /^\d{1,12}(\.\d{1,2})?$/;
const present = (key) => (dto) => dto[key] !== null && dto[key] !== undefined;
let LedgerBillEntryDto = class LedgerBillEntryDto {
};
exports.LedgerBillEntryDto = LedgerBillEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('externalId')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerBillEntryDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The account the line posts to' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerBillEntryDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'What was bought, by name' }),
    (0, class_validator_1.ValidateIf)(present('item')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerBillEntryDto.prototype, "item", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('description')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(65535),
    __metadata("design:type", String)
], LedgerBillEntryDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The price of one, a decimal string; may be negative',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.SIGNED_DECIMAL_PATTERN),
    __metadata("design:type", String)
], LedgerBillEntryDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'How many, a decimal string', default: '1' }),
    (0, class_validator_1.ValidateIf)(present('quantity')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.SIGNED_DECIMAL_PATTERN),
    __metadata("design:type", String)
], LedgerBillEntryDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('metadata')),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], LedgerBillEntryDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerManualJournal_dto_1.LedgerTrackingDto], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerManualJournal_dto_1.LedgerTrackingDto),
    __metadata("design:type", Array)
], LedgerBillEntryDto.prototype, "tracking", void 0);
exports.LedgerBillEntryDto = LedgerBillEntryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerBillEntryDto);
let LedgerBillDto = class LedgerBillDto {
};
exports.LedgerBillDto = LedgerBillDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'On an edit: the version of the record the edit was made from',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], LedgerBillDto.prototype, "version", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('externalId')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerBillDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'True for a document still open when the books began. It is dated on or before the day the books start, and posts its total against opening balance equity on that day',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], LedgerBillDto.prototype, "opening", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'The id of the vendor' }),
    (0, class_validator_1.ValidateIf)(present('vendorId')),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerBillDto.prototype, "vendorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The external id of the vendor, made with no name when there is none yet',
    }),
    (0, class_validator_1.ValidateIf)(present('vendorExternalId')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerBillDto.prototype, "vendorExternalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The instant the bill was received' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LedgerBillDto.prototype, "postedOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('dueOn')),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LedgerBillDto.prototype, "dueOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'With `due_on_receipt` the bill is due when it was received',
    }),
    (0, class_validator_1.ValidateIf)(present('terms')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(40),
    __metadata("design:type", String)
], LedgerBillDto.prototype, "terms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('reference')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerBillDto.prototype, "reference", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('note')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(65535),
    __metadata("design:type", String)
], LedgerBillDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('metadata')),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], LedgerBillDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerBillEntryDto], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(trade_constants_1.DOCUMENT_MAX_ENTRIES),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerBillEntryDto),
    __metadata("design:type", Array)
], LedgerBillDto.prototype, "entries", void 0);
exports.LedgerBillDto = LedgerBillDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerBillDto);
let ListLedgerBillsQueryDto = class ListLedgerBillsQueryDto {
};
exports.ListLedgerBillsQueryDto = ListLedgerBillsQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'One status or several, separated by commas',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^(open|partially_paid|paid|voided)(,(open|partially_paid|paid|voided))*$/),
    __metadata("design:type", String)
], ListLedgerBillsQueryDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], ListLedgerBillsQueryDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Received at or after' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ListLedgerBillsQueryDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Received at or before' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ListLedgerBillsQueryDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{1,9}$/),
    __metadata("design:type", String)
], ListLedgerBillsQueryDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{1,9}$/),
    __metadata("design:type", String)
], ListLedgerBillsQueryDto.prototype, "pageSize", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'With `true`, a list of bills also answers `credits`: what each vendor has left to apply, from credits and from payments',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^(true|false)$/),
    __metadata("design:type", String)
], ListLedgerBillsQueryDto.prototype, "withCredits", void 0);
exports.ListLedgerBillsQueryDto = ListLedgerBillsQueryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], ListLedgerBillsQueryDto);
let LedgerBillAllocationDto = class LedgerBillAllocationDto {
};
exports.LedgerBillAllocationDto = LedgerBillAllocationDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerBillAllocationDto.prototype, "billId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.MONEY_PATTERN),
    __metadata("design:type", String)
], LedgerBillAllocationDto.prototype, "amount", void 0);
exports.LedgerBillAllocationDto = LedgerBillAllocationDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerBillAllocationDto);
let LedgerBillPaymentDto = class LedgerBillPaymentDto {
};
exports.LedgerBillPaymentDto = LedgerBillPaymentDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('externalId')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerBillPaymentDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The instant the money moved' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LedgerBillPaymentDto.prototype, "paidOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Kept as sent' }),
    (0, class_validator_1.ValidateIf)(present('method')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], LedgerBillPaymentDto.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Kept as sent' }),
    (0, class_validator_1.ValidateIf)(present('processor')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], LedgerBillPaymentDto.prototype, "processor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.MONEY_PATTERN),
    __metadata("design:type", String)
], LedgerBillPaymentDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The account the money left; without one it waits in the clearing account',
    }),
    (0, class_validator_1.ValidateIf)(present('accountId')),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerBillPaymentDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The vendor what is left unapplied is a credit with. Without one it is the vendor of the bills paid, when they have one',
    }),
    (0, class_validator_1.ValidateIf)(present('vendorId')),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerBillPaymentDto.prototype, "vendorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('reference')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerBillPaymentDto.prototype, "reference", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('note')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(65535),
    __metadata("design:type", String)
], LedgerBillPaymentDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('metadata')),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], LedgerBillPaymentDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerBillAllocationDto], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(trade_constants_1.PAYMENT_MAX_ALLOCATIONS),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerBillAllocationDto),
    __metadata("design:type", Array)
], LedgerBillPaymentDto.prototype, "allocations", void 0);
exports.LedgerBillPaymentDto = LedgerBillPaymentDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerBillPaymentDto);
let LedgerInvoiceDto = class LedgerInvoiceDto {
};
exports.LedgerInvoiceDto = LedgerInvoiceDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'On an edit: the version of the record the edit was made from',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], LedgerInvoiceDto.prototype, "version", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('externalId')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerInvoiceDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'True for a document still open when the books began. It is dated on or before the day the books start, and posts its total against opening balance equity on that day',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], LedgerInvoiceDto.prototype, "opening", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'The id of the customer' }),
    (0, class_validator_1.ValidateIf)(present('customerId')),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerInvoiceDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The external id of the customer, who must exist',
    }),
    (0, class_validator_1.ValidateIf)(present('customerExternalId')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerInvoiceDto.prototype, "customerExternalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The instant the invoice was sent' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LedgerInvoiceDto.prototype, "postedOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('dueOn')),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LedgerInvoiceDto.prototype, "dueOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'With `due_on_receipt` the invoice is due when it was sent',
    }),
    (0, class_validator_1.ValidateIf)(present('terms')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(40),
    __metadata("design:type", String)
], LedgerInvoiceDto.prototype, "terms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Kept as sent; one is issued when none is sent',
    }),
    (0, class_validator_1.ValidateIf)(present('invoiceNumber')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerInvoiceDto.prototype, "invoiceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('reference')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerInvoiceDto.prototype, "reference", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('note')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(65535),
    __metadata("design:type", String)
], LedgerInvoiceDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('metadata')),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], LedgerInvoiceDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerBillEntryDto], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(trade_constants_1.DOCUMENT_MAX_ENTRIES),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerBillEntryDto),
    __metadata("design:type", Array)
], LedgerInvoiceDto.prototype, "entries", void 0);
exports.LedgerInvoiceDto = LedgerInvoiceDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerInvoiceDto);
let ListLedgerInvoicesQueryDto = class ListLedgerInvoicesQueryDto extends ListLedgerBillsQueryDto {
};
exports.ListLedgerInvoicesQueryDto = ListLedgerInvoicesQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{1,9}$/),
    __metadata("design:type", String)
], ListLedgerInvoicesQueryDto.prototype, "customerId", void 0);
exports.ListLedgerInvoicesQueryDto = ListLedgerInvoicesQueryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], ListLedgerInvoicesQueryDto);
let LedgerInvoiceAllocationDto = class LedgerInvoiceAllocationDto {
};
exports.LedgerInvoiceAllocationDto = LedgerInvoiceAllocationDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The invoice this part pays. A part names this or accountId.',
    }),
    (0, class_validator_1.ValidateIf)(present('invoiceId')),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerInvoiceAllocationDto.prototype, "invoiceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The account this part is paid to in place of an invoice, as the rest of a check kept as credit is',
    }),
    (0, class_validator_1.ValidateIf)(present('accountId')),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerInvoiceAllocationDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Kept on a part paid to an account',
    }),
    (0, class_validator_1.ValidateIf)(present('memo')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(trade_constants_1.ALLOCATION_MEMO_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerInvoiceAllocationDto.prototype, "memo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.MONEY_PATTERN),
    __metadata("design:type", String)
], LedgerInvoiceAllocationDto.prototype, "amount", void 0);
exports.LedgerInvoiceAllocationDto = LedgerInvoiceAllocationDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerInvoiceAllocationDto);
let LedgerInvoicePaymentDto = class LedgerInvoicePaymentDto {
};
exports.LedgerInvoicePaymentDto = LedgerInvoicePaymentDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('externalId')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerInvoicePaymentDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The customer the money came from' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerInvoicePaymentDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The instant the money moved' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LedgerInvoicePaymentDto.prototype, "paidOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Kept as sent. `CREDIT_BALANCE` redeems a credit balance and moves no cash.',
    }),
    (0, class_validator_1.ValidateIf)(present('method')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], LedgerInvoicePaymentDto.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Kept as sent' }),
    (0, class_validator_1.ValidateIf)(present('processor')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], LedgerInvoicePaymentDto.prototype, "processor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.MONEY_PATTERN),
    __metadata("design:type", String)
], LedgerInvoicePaymentDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The account the money landed in; without one it waits in the clearing account',
    }),
    (0, class_validator_1.ValidateIf)(present('accountId')),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerInvoicePaymentDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The account a redeemed credit balance is taken from',
    }),
    (0, class_validator_1.ValidateIf)(present('redemptionAccountId')),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerInvoicePaymentDto.prototype, "redemptionAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('reference')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerInvoicePaymentDto.prototype, "reference", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('note')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(65535),
    __metadata("design:type", String)
], LedgerInvoicePaymentDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('metadata')),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], LedgerInvoicePaymentDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerInvoiceAllocationDto], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(trade_constants_1.PAYMENT_MAX_ALLOCATIONS),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerInvoiceAllocationDto),
    __metadata("design:type", Array)
], LedgerInvoicePaymentDto.prototype, "allocations", void 0);
exports.LedgerInvoicePaymentDto = LedgerInvoicePaymentDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerInvoicePaymentDto);
const CREDIT_STATUSES_PATTERN = /^(open|partially_applied|applied|voided)(,(open|partially_applied|applied|voided))*$/;
let ListLedgerVendorCreditsQueryDto = class ListLedgerVendorCreditsQueryDto extends (0, swagger_1.OmitType)(ListLedgerBillsQueryDto, ['status']) {
};
exports.ListLedgerVendorCreditsQueryDto = ListLedgerVendorCreditsQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'One status or several, separated by commas',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(CREDIT_STATUSES_PATTERN),
    __metadata("design:type", String)
], ListLedgerVendorCreditsQueryDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{1,9}$/),
    __metadata("design:type", String)
], ListLedgerVendorCreditsQueryDto.prototype, "vendorId", void 0);
exports.ListLedgerVendorCreditsQueryDto = ListLedgerVendorCreditsQueryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], ListLedgerVendorCreditsQueryDto);
let ListLedgerCreditNotesQueryDto = class ListLedgerCreditNotesQueryDto extends (0, swagger_1.OmitType)(ListLedgerBillsQueryDto, ['status']) {
};
exports.ListLedgerCreditNotesQueryDto = ListLedgerCreditNotesQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'One status or several, separated by commas',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(CREDIT_STATUSES_PATTERN),
    __metadata("design:type", String)
], ListLedgerCreditNotesQueryDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{1,9}$/),
    __metadata("design:type", String)
], ListLedgerCreditNotesQueryDto.prototype, "customerId", void 0);
exports.ListLedgerCreditNotesQueryDto = ListLedgerCreditNotesQueryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], ListLedgerCreditNotesQueryDto);
let ListLedgerPaymentsQueryDto = class ListLedgerPaymentsQueryDto {
};
exports.ListLedgerPaymentsQueryDto = ListLedgerPaymentsQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'With `true`, only payments with money left unapplied',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^(true|false)$/),
    __metadata("design:type", String)
], ListLedgerPaymentsQueryDto.prototype, "unapplied", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The vendor the credit is with',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{1,9}$/),
    __metadata("design:type", String)
], ListLedgerPaymentsQueryDto.prototype, "vendorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{1,9}$/),
    __metadata("design:type", String)
], ListLedgerPaymentsQueryDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{1,9}$/),
    __metadata("design:type", String)
], ListLedgerPaymentsQueryDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{1,9}$/),
    __metadata("design:type", String)
], ListLedgerPaymentsQueryDto.prototype, "pageSize", void 0);
exports.ListLedgerPaymentsQueryDto = ListLedgerPaymentsQueryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], ListLedgerPaymentsQueryDto);
let LedgerBillApplicationDto = class LedgerBillApplicationDto {
};
exports.LedgerBillApplicationDto = LedgerBillApplicationDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('externalId')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerBillApplicationDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bill applied to' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerBillApplicationDto.prototype, "billId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string, above zero' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.MONEY_PATTERN),
    __metadata("design:type", String)
], LedgerBillApplicationDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The version of the payment or credit applied',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], LedgerBillApplicationDto.prototype, "version", void 0);
exports.LedgerBillApplicationDto = LedgerBillApplicationDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerBillApplicationDto);
let LedgerInvoiceApplicationDto = class LedgerInvoiceApplicationDto {
};
exports.LedgerInvoiceApplicationDto = LedgerInvoiceApplicationDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)(present('externalId')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerInvoiceApplicationDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The invoice applied to' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerInvoiceApplicationDto.prototype, "invoiceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string, above zero' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.MONEY_PATTERN),
    __metadata("design:type", String)
], LedgerInvoiceApplicationDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The version of the payment or credit applied',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], LedgerInvoiceApplicationDto.prototype, "version", void 0);
exports.LedgerInvoiceApplicationDto = LedgerInvoiceApplicationDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerInvoiceApplicationDto);
let LedgerCreditNoteDto = class LedgerCreditNoteDto extends (0, swagger_1.OmitType)(LedgerInvoiceDto, [
    'invoiceNumber',
]) {
};
exports.LedgerCreditNoteDto = LedgerCreditNoteDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Kept as sent; one is issued when none is sent',
    }),
    (0, class_validator_1.ValidateIf)(present('creditNoteNumber')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerCreditNoteDto.prototype, "creditNoteNumber", void 0);
exports.LedgerCreditNoteDto = LedgerCreditNoteDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerCreditNoteDto);
//# sourceMappingURL=LedgerBill.dto.js.map