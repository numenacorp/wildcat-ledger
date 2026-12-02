"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importFile = importFile;
exports.importWebpackSeedModule = importWebpackSeedModule;
const fs = require("fs");
const path = require("path");
async function isModuleType(filepath) {
    if (process.env.npm_package_json) {
        const { promisify } = require('util');
        const readFile = promisify(fs.readFile);
        const packageJson = JSON.parse(await readFile(process.env.npm_package_json, 'utf-8'));
        if (packageJson.type === 'module') {
            return true;
        }
    }
    return process.env.npm_package_type === 'module' || filepath.endsWith('.mjs');
}
async function importFile(filepath) {
    return (await isModuleType(filepath))
        ? Promise.resolve(`${require('url').pathToFileURL(filepath)}`).then(s => require(s)) : require(filepath);
}
async function importWebpackSeedModule(moduleName, seedsDirectory) {
    const utilsDir = __dirname;
    const seedsDirAbsolute = path.isAbsolute(seedsDirectory)
        ? seedsDirectory
        : path.resolve(process.cwd(), seedsDirectory);
    const relativePath = path.relative(utilsDir, seedsDirAbsolute);
    const importPath = relativePath.split(path.sep).join('/');
    let finalPath = importPath;
    if (!finalPath || finalPath === '.') {
        finalPath = './';
    }
    else if (!finalPath.startsWith('.')) {
        finalPath = `./${finalPath}`;
    }
    return Promise.resolve(`${`${finalPath}/${moduleName}`}`).then(s => require(s));
}
//# sourceMappingURL=Utils.js.map