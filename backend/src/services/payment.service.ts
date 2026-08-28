import crypto from "crypto";

class EsewaService {
  private productCode: string;
  private secretKey: string;
  private paymentUrl: string;
  private statusUrl: string;
  private frontendUrl: string;
  private backendUrl: string;

  constructor() {
    if (!process.env.ESEWA_PRODUCT_CODE) {
      throw new Error("ESEWA_PRODUCT_CODE is not defined");
    }

    if (!process.env.ESEWA_SECRET_KEY) {
      throw new Error("ESEWA_SECRET_KEY is not defined");
    }

    if (!process.env.ESEWA_PAYMENT_URL) {
      throw new Error("ESEWA_PAYMENT_URL is not defined");
    }

    if (!process.env.ESEWA_STATUS_URL) {
      throw new Error("ESEWA_STATUS_URL is not defined");
    }

    if (!process.env.FRONTEND_URL) {
      throw new Error("FRONTEND_URL is not defined");
    }

    if (!process.env.BACKEND_URL) {
      throw new Error("BACKEND_URL is not defined");
    }

    this.productCode =
      process.env.ESEWA_PRODUCT_CODE;

    this.secretKey =
      process.env.ESEWA_SECRET_KEY;

    this.paymentUrl =
      process.env.ESEWA_PAYMENT_URL;

    this.statusUrl =
      process.env.ESEWA_STATUS_URL;

    this.frontendUrl =
      process.env.FRONTEND_URL;

    this.backendUrl =
      process.env.BACKEND_URL;
  }


  // -----------------------------------
  // Generate eSewa signature
  // -----------------------------------

  private generateSignature(
    totalAmount: string,
    transactionUuid: string
  ): string {

    const message =
      `total_amount=${totalAmount},` +
      `transaction_uuid=${transactionUuid},` +
      `product_code=${this.productCode}`;

    return crypto
      .createHmac(
        "sha256",
        this.secretKey
      )
      .update(message)
      .digest("base64");
  }


  // -----------------------------------
  // Create payment
  // -----------------------------------

  createPayment(
    amount: number,
    transactionUuid: string
  ) {

    const totalAmount =
      amount.toFixed(2);

    const signature =
      this.generateSignature(
        totalAmount,
        transactionUuid
      );

    return {
      amount: totalAmount,

      tax_amount: "0",

      total_amount: totalAmount,

      transaction_uuid:
        transactionUuid,

      product_code:
        this.productCode,

      product_service_charge: "0",

      product_delivery_charge: "0",

      success_url:
        `${this.backendUrl}/api/payments/esewa/success`,

      failure_url:
        `${this.backendUrl}/api/payments/esewa/failure`,

      signed_field_names:
        "total_amount,transaction_uuid,product_code",

      signature,

      payment_url:
        this.paymentUrl,
    };
  }


  // -----------------------------------
  // Verify returned signature
  // -----------------------------------

  verifyResponseSignature(
    totalAmount: string,
    transactionUuid: string,
    productCode: string,
    signature: string
  ): boolean {

    const message =
      `total_amount=${totalAmount},` +
      `transaction_uuid=${transactionUuid},` +
      `product_code=${productCode}`;

    const expectedSignature =
      crypto
        .createHmac(
          "sha256",
          this.secretKey
        )
        .update(message)
        .digest("base64");

    return (
      expectedSignature === signature
    );
  }


  // -----------------------------------
  // Decode eSewa response
  // -----------------------------------

  decodeResponse(
    encodedResponse: string
  ) {

    const decoded =
      Buffer
        .from(
          encodedResponse,
          "base64"
        )
        .toString("utf-8");

    return JSON.parse(decoded);
  }


  // -----------------------------------
  // Check transaction status
  // -----------------------------------

  async checkTransactionStatus(
    transactionUuid: string,
    totalAmount: number
  ) {

    const url =
      new URL(this.statusUrl);

    url.searchParams.set(
      "product_code",
      this.productCode
    );

    url.searchParams.set(
      "total_amount",
      totalAmount.toFixed(2)
    );

    url.searchParams.set(
      "transaction_uuid",
      transactionUuid
    );


    const response =
      await fetch(url.toString());


    if (!response.ok) {
      throw new Error(
        `eSewa status request failed: ${response.status}`
      );
    }


    return await response.json();
  }


  getFrontendUrl() {
    return this.frontendUrl;
  }
}

export default new EsewaService();