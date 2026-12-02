"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactAddressTextFormat = exports.defaultContactAddressFormat = exports.organizationAddressTextFormat = exports.defaultOrganizationAddressFormat = void 0;
const sanitizeHtml = require("sanitize-html");
const SANITIZE_OPTIONS = {
    allowedTags: ['b', 'strong'],
    allowedAttributes: { a: ['href'] },
};
exports.defaultOrganizationAddressFormat = `
<strong>{ORGANIZATION_NAME}</strong>
{ADDRESS_1}
{ADDRESS_2}
{CITY} {STATE} {POSTAL_CODE}
{COUNTRY}
{PHONE}
`;
const formatText = (message, replacements) => {
    let formattedMessage = Object.entries(replacements).reduce((msg, [key, value]) => {
        return msg
            .split(`{${key}}`)
            .join(sanitizeHtml(value || '', SANITIZE_OPTIONS));
    }, message);
    formattedMessage = formattedMessage.replace(/^\s*[\r\n]/gm, '');
    formattedMessage = formattedMessage.replace(/\n{2,}/g, '\n');
    formattedMessage = formattedMessage.replace(/\n/g, '<br />');
    formattedMessage = formattedMessage.trim();
    return formattedMessage;
};
const organizationAddressTextFormat = (message, args) => {
    const replacements = {
        ORGANIZATION_NAME: args.organizationName || '',
        ADDRESS_1: args.address1 || '',
        ADDRESS_2: args.address2 || '',
        CITY: args.city || '',
        STATE: args.state || '',
        POSTAL_CODE: args.postalCode || '',
        COUNTRY: args.country || '',
        PHONE: args.phone || '',
    };
    return formatText(message, replacements);
};
exports.organizationAddressTextFormat = organizationAddressTextFormat;
exports.defaultContactAddressFormat = `{CONTACT_NAME}
{ADDRESS_1}
{ADDRESS_2}
{CITY} {STATE} {POSTAL_CODE}
{COUNTRY}
{PHONE}
`;
const contactAddressTextFormat = (contact, message = exports.defaultContactAddressFormat) => {
    const args = {
        displayName: contact.displayName,
        address1: contact.billingAddress1,
        address2: contact.billingAddress2,
        state: contact.billingAddressState,
        country: contact.billingAddressCountry,
        postalCode: contact?.billingAddressPostcode,
        city: contact?.billingAddressCity,
        email: contact?.email,
        phone: contact?.billingAddressPhone,
    };
    const replacements = {
        CONTACT_NAME: args.displayName || '',
        ADDRESS_1: args.address1 || '',
        ADDRESS_2: args.address2 || '',
        CITY: args.city || '',
        STATE: args.state || '',
        POSTAL_CODE: args.postalCode || '',
        COUNTRY: args.country || '',
        EMAIL: args?.email || '',
        PHONE: args?.phone || '',
    };
    return formatText(message, replacements);
};
exports.contactAddressTextFormat = contactAddressTextFormat;
//# sourceMappingURL=address-text-format.js.map