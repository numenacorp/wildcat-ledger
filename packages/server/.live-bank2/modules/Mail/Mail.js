"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Mail = void 0;
const fs = require("fs");
const Mustache = require("mustache");
const path = require("path");
class Mail {
    constructor() {
        this.subject = '';
        this.content = '';
        this.from = `${process.env.MAIL_FROM_NAME} ${process.env.MAIL_FROM_ADDRESS}`;
    }
    get mailOptions() {
        return {
            to: this.to,
            from: this.from,
            cc: this.cc,
            bcc: this.bcc,
            subject: this.subject,
            html: this.html,
            attachments: this.attachments,
            replyTo: this.replyTo,
        };
    }
    get html() {
        return this.view ? Mail.render(this.view, this.data) : this.content;
    }
    setTo(to) {
        this.to = to;
        return this;
    }
    setCC(cc) {
        this.cc = cc;
        return this;
    }
    setBCC(bcc) {
        this.bcc = bcc;
        return this;
    }
    setReplyTo(replyTo) {
        this.replyTo = replyTo;
        return this;
    }
    setFrom(from) {
        this.from = from;
        return this;
    }
    setAttachments(attachments) {
        this.attachments = attachments;
        return this;
    }
    setSubject(subject) {
        this.subject = subject;
        return this;
    }
    setView(view) {
        this.view = view;
        return this;
    }
    setData(data) {
        this.data = data;
        return this;
    }
    setContent(content) {
        this.content = content;
        return this;
    }
    static render(view, data) {
        const viewContent = Mail.getViewContent(view);
        return Mustache.render(viewContent, data);
    }
    static getViewContent(view) {
        const filePath = path.join(__dirname, '../../..', `static/${view}`);
        return fs.readFileSync(filePath, 'utf8');
    }
}
exports.Mail = Mail;
//# sourceMappingURL=Mail.js.map