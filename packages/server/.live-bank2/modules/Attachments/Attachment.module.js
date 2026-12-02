"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttachmentsModule = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const multerS3 = require("multer-s3");
const nestjs_cls_1 = require("nestjs-cls");
const S3_module_1 = require("../S3/S3.module");
const DeleteAttachment_1 = require("./DeleteAttachment");
const GetAttachment_1 = require("./GetAttachment");
const GetAttachmentPresignedUrl_1 = require("./GetAttachmentPresignedUrl");
const LinkAttachment_1 = require("./LinkAttachment");
const UnlinkAttachment_1 = require("./UnlinkAttachment");
const ValidateAttachments_1 = require("./ValidateAttachments");
const AttachmentsOnPaymentsMade_1 = require("./events/AttachmentsOnPaymentsMade");
const AttachmentsOnBills_1 = require("./events/AttachmentsOnBills");
const AttachmentsOnCreditNote_1 = require("./events/AttachmentsOnCreditNote");
const AttachmentsOnExpenses_1 = require("./events/AttachmentsOnExpenses");
const AttachmentsOnPaymentsReceived_1 = require("./events/AttachmentsOnPaymentsReceived");
const AttachmentsOnManualJournals_1 = require("./events/AttachmentsOnManualJournals");
const AttachmentsOnVendorCredits_1 = require("./events/AttachmentsOnVendorCredits");
const AttachmentsOnSaleInvoice_1 = require("./events/AttachmentsOnSaleInvoice");
const AttachmentsOnSaleReceipts_1 = require("./events/AttachmentsOnSaleReceipts");
const AttachmentsOnSaleEstimates_1 = require("./events/AttachmentsOnSaleEstimates");
const Attachments_controller_1 = require("./Attachments.controller");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const Document_model_1 = require("./models/Document.model");
const DocumentLink_model_1 = require("./models/DocumentLink.model");
const AttachmentsApplication_1 = require("./AttachmentsApplication");
const UploadDocument_1 = require("./UploadDocument");
const S3UploadPipeline_1 = require("./S3UploadPipeline");
const files_constants_1 = require("../../common/constants/files.constants");
const config_1 = require("@nestjs/config");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(Document_model_1.DocumentModel),
    (0, Tenancy_module_1.RegisterTenancyModel)(DocumentLink_model_1.DocumentLinkModel),
];
let AttachmentsModule = class AttachmentsModule {
};
exports.AttachmentsModule = AttachmentsModule;
exports.AttachmentsModule = AttachmentsModule = __decorate([
    (0, common_1.Module)({
        imports: [S3_module_1.S3Module, ...models],
        exports: [...models, GetAttachmentPresignedUrl_1.GetAttachmentPresignedUrl],
        controllers: [Attachments_controller_1.AttachmentsController],
        providers: [
            DeleteAttachment_1.DeleteAttachment,
            GetAttachment_1.GetAttachment,
            GetAttachmentPresignedUrl_1.GetAttachmentPresignedUrl,
            LinkAttachment_1.LinkAttachment,
            UnlinkAttachment_1.UnlinkAttachment,
            ValidateAttachments_1.ValidateAttachments,
            AttachmentsOnPaymentsMade_1.AttachmentsOnBillPayments,
            AttachmentsOnBills_1.AttachmentsOnBills,
            AttachmentsOnCreditNote_1.AttachmentsOnCreditNote,
            AttachmentsOnExpenses_1.AttachmentsOnExpenses,
            AttachmentsOnPaymentsReceived_1.AttachmentsOnPaymentsReceived,
            AttachmentsOnManualJournals_1.AttachmentsOnManualJournals,
            AttachmentsOnVendorCredits_1.AttachmentsOnVendorCredits,
            AttachmentsOnSaleInvoice_1.AttachmentsOnSaleInvoiceCreated,
            AttachmentsOnSaleReceipts_1.AttachmentsOnSaleReceipt,
            AttachmentsOnSaleEstimates_1.AttachmentsOnSaleEstimates,
            AttachmentsApplication_1.AttachmentsApplication,
            UploadDocument_1.UploadDocument,
            S3UploadPipeline_1.AttachmentUploadPipeline,
            {
                provide: files_constants_1.MULTER_MODULE_OPTIONS,
                inject: [config_1.ConfigService, S3_module_1.S3_CLIENT, nestjs_cls_1.ClsService],
                useFactory: (configService, s3, cls) => ({
                    storage: multerS3({
                        s3,
                        bucket: configService.get('s3.bucket'),
                        contentType: multerS3.AUTO_CONTENT_TYPE,
                        metadata: function (req, file, cb) {
                            cb(null, { fieldName: file.fieldname });
                        },
                        key: function (req, file, cb) {
                            const organizationId = cls.get('organizationId');
                            if (!organizationId) {
                                return cb(new Error('Tenant context required for upload.'), undefined);
                            }
                            cb(null, `${organizationId}/${(0, node_crypto_1.randomUUID)()}`);
                        },
                        acl: function (req, file, cb) {
                            const aclValue = true ? 'public-read' : 'private';
                            cb(null, aclValue);
                        },
                    }),
                }),
            },
        ],
    })
], AttachmentsModule);
//# sourceMappingURL=Attachment.module.js.map