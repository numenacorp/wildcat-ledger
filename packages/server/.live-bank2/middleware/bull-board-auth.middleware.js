"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBullBoardAuthMiddleware = createBullBoardAuthMiddleware;
function createBullBoardAuthMiddleware(enabled, username, password) {
    return (req, res, next) => {
        if (!enabled) {
            res.status(404).send('Not Found');
            return;
        }
        if (!username || !password) {
            return next();
        }
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Basic ')) {
            res.setHeader('WWW-Authenticate', 'Basic realm="Bull Board"');
            res.status(401).send('Authentication required');
            return;
        }
        const base64Credentials = authHeader.slice(6);
        let decoded;
        try {
            decoded = Buffer.from(base64Credentials, 'base64').toString('utf8');
        }
        catch {
            res.setHeader('WWW-Authenticate', 'Basic realm="Bull Board"');
            res.status(401).send('Invalid credentials');
            return;
        }
        const colonIndex = decoded.indexOf(':');
        if (colonIndex === -1) {
            res.setHeader('WWW-Authenticate', 'Basic realm="Bull Board"');
            res.status(401).send('Invalid credentials');
            return;
        }
        const reqUsername = decoded.slice(0, colonIndex);
        const reqPassword = decoded.slice(colonIndex + 1);
        if (reqUsername !== username || reqPassword !== password) {
            res.setHeader('WWW-Authenticate', 'Basic realm="Bull Board"');
            res.status(401).send('Invalid credentials');
            return;
        }
        next();
    };
}
//# sourceMappingURL=bull-board-auth.middleware.js.map