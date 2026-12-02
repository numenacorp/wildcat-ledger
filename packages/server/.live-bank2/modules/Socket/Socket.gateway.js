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
exports.SocketGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const common_1 = require("@nestjs/common");
let SocketGateway = class SocketGateway {
    constructor() {
        this.logger = new common_1.Logger('SocketGateway');
    }
    afterInit(_server) {
        this.logger.log('Socket.IO Gateway initialized');
    }
    handleConnection(client, ..._args) {
        this.logger.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        this.logger.log(`Client disconnected: ${client.id}`);
    }
    handleJoinUserRoom(client, payload) {
        const { userId } = payload;
        if (userId) {
            const roomName = `user:${userId}`;
            client.join(roomName);
            this.logger.log(`Client ${client.id} joined room ${roomName}`);
        }
    }
    handleLeaveUserRoom(client, payload) {
        const { userId } = payload;
        if (userId) {
            const roomName = `user:${userId}`;
            client.leave(roomName);
            this.logger.log(`Client ${client.id} left room ${roomName}`);
        }
    }
    emitNewTransactionsData() {
        this.server.emit('NEW_TRANSACTIONS_DATA');
        this.logger.log('Emitted NEW_TRANSACTIONS_DATA event');
    }
    emitSubscriptionChanged() {
        this.server.emit('SUBSCRIPTION_CHANGED');
        this.logger.log('Emitted SUBSCRIPTION_CHANGED event');
    }
    emitNotification(userId, notification) {
        if (userId) {
            const roomName = `user:${userId}`;
            this.server.to(roomName).emit('NOTIFICATION', notification);
            this.logger.log(`Emitted NOTIFICATION event to user ${userId}`);
        }
        else {
            this.server.emit('NOTIFICATION', notification);
            this.logger.log('Emitted NOTIFICATION event to all users');
        }
    }
    emitWorkspacesChanged() {
        this.server.emit('WORKSPACES_CHANGED');
        this.logger.log('Emitted WORKSPACES_CHANGED event');
    }
};
exports.SocketGateway = SocketGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], SocketGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('join-user-room'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], SocketGateway.prototype, "handleJoinUserRoom", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('leave-user-room'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], SocketGateway.prototype, "handleLeaveUserRoom", null);
exports.SocketGateway = SocketGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        namespace: '/',
        path: '/socket',
        cors: {
            origin: '*',
            methods: ['GET', 'POST'],
        },
    })
], SocketGateway);
//# sourceMappingURL=Socket.gateway.js.map