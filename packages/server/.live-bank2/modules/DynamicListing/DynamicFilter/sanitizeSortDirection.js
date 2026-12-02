"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeSortDirection = sanitizeSortDirection;
function sanitizeSortDirection(order) {
    return String(order ?? '').toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
}
//# sourceMappingURL=sanitizeSortDirection.js.map