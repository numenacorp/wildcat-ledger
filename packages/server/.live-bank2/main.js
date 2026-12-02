"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const nestjs_cls_1 = require("nestjs-cls");
const path = require("path");
require("./utils/moment-mysql");
const App_module_1 = require("./modules/App/App.module");
const request_body_1 = require("./common/request-body");
global.__public_dirname = path.join(__dirname, '..', 'public');
global.__static_dirname = path.join(__dirname, '../static');
global.__views_dirname = path.join(global.__static_dirname, '/views');
global.__images_dirname = path.join(global.__static_dirname, '/images');
async function bootstrap() {
    const app = await core_1.NestFactory.create(App_module_1.AppModule, {
        rawBody: true,
    });
    app.set('query parser', 'extended');
    (0, request_body_1.applyRequestBodyLimit)(app, '/api/ledger');
    app.setGlobalPrefix('/api');
    app.use(new nestjs_cls_1.ClsMiddleware({}).use);
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Bigcapital')
        .setDescription('Financial accounting software')
        .setVersion('1.0')
        .build();
    const documentFactory = () => swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('swagger', app, documentFactory);
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
//# sourceMappingURL=main.js.map