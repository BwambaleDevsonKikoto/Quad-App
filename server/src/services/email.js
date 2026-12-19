const nodemailer = require("nodemailer");
const pug = require("pug");
const htmlToText = require("html-to-text");
const path = require("path");

class Email {
  constructor(user, url) {
    this.user = user;
    this.url = url;
    this.to = user.email;
    this.from = process.env.EMAIL_FROM;
    this.firstName = user.name.split(" ")[0];
    this.name = user.name;
  }

  _createNewTransport() {
    if (process.env.NODE_ENV === "production") {
      // Production emails
      return nodemailer.createTransport({
        service: process.env.EMAIL_PROD_HOST,
        port: process.env.EMAIL_PROD_PORT,
        auth: {
          user: process.env.EMAIL_PROD_USERNAME,
          pass: process.env.EMAIL_PROD_PASSWORD,
        },
      });
    }

    // Send dev
    const transOpts = {
      host: process.env.EMAIL_DEV_HOST,
      port: process.env.EMAIL_DEV_PORT,
      auth: {
        user: process.env.EMAIL_DEV_USERNAME,
        password: process.env.EMAIL_DEV_PASSWORD,
      },
    };
    return nodemailer.createTransport(transOpts);
  }

  async _send(templateName, subject) {
    const html = pug.renderFile(
      path.join(__dirname, "..", "views", `${templateName}.pug`),
      {
        name: this.name,
        userName: this.firstName,
        url: this.url,
        subject,
        appName: process.env.APP_NAME,
        brand: process.env.APP_NAME,
      },
    );

    const mailOptions = {
      from: this.from,
      to: this.to,
      subject,
      text: htmlToText.htmlToText(html),
      html,
    };

    await this._createNewTransport().sendEmail(mailOptions);
  }

  async sendWelcome() {
    await this._send(
      "welcome",
      "Welcome to quad, your next generation image manipulation tool.",
    );
  }

  async sendRecovery() {
    await this._send(
      "recovery",
      `Forgot your email, click the link below to reset password (Valid for 10 minutes)\n ${this.url} \n If you didn't request for this email kindly ignore.`,
    );
  }
}

module.exports = Email;
