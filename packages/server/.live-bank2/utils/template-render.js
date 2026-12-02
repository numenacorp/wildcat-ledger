"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.templateRender = templateRender;
const path = require("path");
const pug = require("pug");
function templateRender(filePath, options) {
    const templatePath = path.join(global.__views_dirname, `${filePath}.pug`);
    return pug.renderFile(templatePath, options);
}
//# sourceMappingURL=template-render.js.map