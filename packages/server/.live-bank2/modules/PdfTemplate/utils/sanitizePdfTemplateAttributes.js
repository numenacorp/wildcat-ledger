"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizePdfTemplateAttributes = sanitizePdfTemplateAttributes;
const sanitizeHtml = require("sanitize-html");
const SANITIZE_OPTIONS = {
    allowedTags: [
        'br',
        'b',
        'i',
        'u',
        'strong',
        'em',
        'p',
        'span',
        'a',
        'ul',
        'ol',
        'li',
    ],
    allowedAttributes: {
        a: ['href'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    disallowedTagsMode: 'discard',
};
function sanitizePdfTemplateAttributes(attributes) {
    const sanitized = {};
    for (const [key, value] of Object.entries(attributes)) {
        sanitized[key] =
            typeof value === 'string' ? sanitizeHtml(value, SANITIZE_OPTIONS) : value;
    }
    return sanitized;
}
//# sourceMappingURL=sanitizePdfTemplateAttributes.js.map