

import {setGlobalOptions} from "firebase-functions";
import {onDocumentUpdated} from "firebase-functions/v2/firestore";
import * as admin from "firebase-admin";
import * as nodemailer from "nodemailer";

admin.initializeApp();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});


setGlobalOptions({maxInstances: 10});


export const sendOrderStatusEmail = onDocumentUpdated(
  "orders/{orderId}",
  async (event) => {
    const before = event.data?.before.data();
    const after = event.data?.after.data();
    if (!before || !after) return;
    if (before.status !== after.status) {
      let subject = "";
      let html = "";
      if (after.status === "confirmed") {
        subject = "Order Confirmed - Reptile Factory";
        html = `<h2>Your order ${event.params.orderId} is confirmed!</h2>`;
      } else if (after.status === "shipped") {
        subject = "Your order is on the way! - Reptile Factory";
        html = `<h2>Your order ${event.params.orderId} has shipped!</h2>`;
      }
      if (after.customerInfo?.email) {
        await transporter.sendMail({
          from: `Reptile Factory <${process.env.GMAIL_USER}>`,
          to: after.customerInfo.email,
          subject,
          html,
        });
      }
    }
    return;
  }
);
