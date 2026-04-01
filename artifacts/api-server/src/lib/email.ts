import { logger } from "./logger";

interface OrderEmailData {
  customerName: string;
  customerEmail: string;
  orderId: number;
  totalAmount: number;
  items: Array<{
    productName: string;
    quantity: number;
    unitPrice: number;
  }>;
  shippingAddress: string;
}

export async function sendOrderConfirmationEmail(data: OrderEmailData): Promise<void> {
  const itemsText = data.items
    .map((item) => `  - ${item.productName} x${item.quantity} @ $${item.unitPrice.toFixed(2)}`)
    .join("\n");

  const emailBody = `
Dear ${data.customerName},

Thank you for your order at Brew & Co.!

Order #${data.orderId} has been confirmed.

Items ordered:
${itemsText}

Total: $${data.totalAmount.toFixed(2)}

Shipping to: ${data.shippingAddress}

Your freshly roasted beans are being prepared and will ship within 1-2 business days.

Warm regards,
The Brew & Co. Team
  `.trim();

  logger.info(
    {
      to: data.customerEmail,
      subject: `Order Confirmation #${data.orderId} - Brew & Co.`,
      body: emailBody,
      orderId: data.orderId,
    },
    "Order confirmation email sent (simulated)"
  );
}
