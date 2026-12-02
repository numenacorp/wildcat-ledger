"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenApiExportCommand = void 0;
const nest_commander_1 = require("nest-commander");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const nestjs_cls_1 = require("nestjs-cls");
const path = require("path");
const fs = require("fs");
require("../../../utils/moment-mysql");
const App_module_1 = require("../../App/App.module");
let OpenApiExportCommand = class OpenApiExportCommand extends nest_commander_1.CommandRunner {
    async run() {
        const serverRoot = process.cwd();
        global.__public_dirname = path.join(serverRoot, 'public');
        global.__static_dirname = path.join(serverRoot, 'static');
        global.__views_dirname = path.join(global.__static_dirname, '/views');
        global.__images_dirname = path.join(global.__static_dirname, '/images');
        const app = await core_1.NestFactory.create(App_module_1.AppModule, {
            rawBody: true,
        });
        app.set('query parser', 'extended');
        app.setGlobalPrefix('/api');
        app.use(new nestjs_cls_1.ClsMiddleware({}).use);
        const config = new swagger_1.DocumentBuilder()
            .setTitle('Bigcapital')
            .setDescription('Financial accounting software')
            .setVersion('1.0')
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, config);
        await app.close();
        const outputPath = path.resolve(process.cwd(), '../../shared/sdk-ts/openapi.json');
        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        fs.writeFileSync(outputPath, JSON.stringify(document, null, 2), 'utf-8');
        console.log(`OpenAPI spec written to ${outputPath}`);
    }
};
exports.OpenApiExportCommand = OpenApiExportCommand;
exports.OpenApiExportCommand = OpenApiExportCommand = __decorate([
    (0, nest_commander_1.Command)({
        name: 'openapi:export',
        description: 'Export the OpenAPI document from the NestJS app to shared/sdk-ts/openapi.json',
    })
], OpenApiExportCommand);
//# sourceMappingURL=OpenApiExport.command.js.map