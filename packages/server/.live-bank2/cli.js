"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const nest_commander_1 = require("nest-commander");
const CLI_module_1 = require("./modules/CLI/CLI.module");
async function bootstrap() {
    await nest_commander_1.CommandFactory.run(CLI_module_1.CLIModule);
}
bootstrap();
//# sourceMappingURL=cli.js.map