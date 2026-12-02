"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Lexer = void 0;
exports.default = token;
const OperationType = {
    LOGIC: 'LOGIC',
    STRING: 'STRING',
    COMPARISON: 'COMPARISON',
    MATH: 'MATH',
};
class Lexer {
    static get optable() {
        return {
            '=': OperationType.LOGIC,
            '&': OperationType.LOGIC,
            '|': OperationType.LOGIC,
            '?': OperationType.LOGIC,
            ':': OperationType.LOGIC,
            "'": OperationType.STRING,
            '"': OperationType.STRING,
            '!': OperationType.COMPARISON,
            '>': OperationType.COMPARISON,
            '<': OperationType.COMPARISON,
            '(': OperationType.MATH,
            ')': OperationType.MATH,
            '+': OperationType.MATH,
            '-': OperationType.MATH,
            '*': OperationType.MATH,
            '/': OperationType.MATH,
            '%': OperationType.MATH,
        };
    }
    constructor(expression) {
        this.currentIndex = 0;
        this.input = expression;
        this.tokenList = [];
    }
    getTokens() {
        let tok;
        do {
            tok = this.pickNext(-1);
            const pos = this.currentIndex;
            switch (Lexer.optable[tok]) {
                case OperationType.LOGIC:
                    this.readLogicOpt(tok);
                    break;
                case OperationType.STRING:
                    this.readString(tok);
                    break;
                case OperationType.COMPARISON:
                    this.readCompare(tok);
                    break;
                case OperationType.MATH:
                    this.receiveToken();
                    break;
                default:
                    this.readValue(tok);
            }
            if (pos === this.currentIndex && tok !== undefined) {
                const err = new Error(`unkonw token ${tok} from input string ${this.input}`);
                err.name = 'UnknowToken';
                throw err;
            }
        } while (tok !== undefined);
        return this.tokenList;
    }
    pickNext(index = 0) {
        return this.input[index + this.currentIndex + 1];
    }
    receiveToken(index = 1) {
        const tok = this.input
            .slice(this.currentIndex, this.currentIndex + index)
            .trim();
        if (tok) {
            this.tokenList.push(tok);
        }
        this.currentIndex += index;
    }
    readString(tok) {
        let next;
        let index = 0;
        do {
            next = this.pickNext(index);
            index += 1;
        } while (next !== tok && next !== undefined);
        this.receiveToken(index + 1);
    }
    readCompare(tok) {
        if (this.pickNext() !== '=') {
            this.receiveToken(1);
            return;
        }
        if (tok === '!' && this.pickNext(1) === '=') {
            this.receiveToken(3);
            return;
        }
        this.receiveToken(2);
    }
    readLogicOpt(tok) {
        if (this.pickNext() === tok) {
            if (tok === '=' && this.pickNext(1) === tok) {
                return this.receiveToken(3);
            }
            return this.receiveToken(2);
        }
        if (tok === '?' || tok === ':') {
            return this.receiveToken(1);
        }
    }
    readValue(tok) {
        if (!tok) {
            return;
        }
        let index = 0;
        while (!Lexer.optable[tok] && tok !== undefined) {
            tok = this.pickNext(index);
            index += 1;
        }
        this.receiveToken(index);
    }
}
exports.Lexer = Lexer;
function token(expression) {
    const lexer = new Lexer(expression);
    return lexer.getTokens();
}
//# sourceMappingURL=Lexer.js.map