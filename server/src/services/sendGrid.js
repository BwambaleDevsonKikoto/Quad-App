const catchAsync = require("../utils/catchAsync");
const sgMail = require('@sendgrid/mail');
//Sending the email

const sendEmail = catchAsync(async function ({
  to,
  subject,
  text,
  html
}) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  await sgMail.send({
    to,
    from: process.env.SENDER_EMAIL,
    subject,
    text,
    html
  });
   console.log('Email sent successfully!');
})

module.exports = sendEmail;
