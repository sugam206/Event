import type {
  Request,
  Response,
} from "express";

import prisma from "../config/prisma.config.js";

import paymentService
  from "../services/payment.service.js";

class PaymentController {

  // ==========================================
  // INITIATE PAYMENT
  // ==========================================

  async initiate(
    req: Request,
    res: Response
  ) {
    try {

      const { bookingId } = req.body;

      if (!bookingId) {
        return res.status(400).json({
          message: "Booking ID is required",
        });
      }


      // Find booking
      const booking =
        await prisma.booking.findUnique({
          where: {
            id: bookingId,
          },
        });


      if (!booking) {
        return res.status(404).json({
          message: "Booking not found",
        });
      }


      // Already paid?
      if (
        booking.paymentStatus === "PAID"
      ) {
        return res.status(400).json({
          message: "Booking is already paid",
        });
      }


      // IMPORTANT:
      // Get amount from database.
      // Never trust amount from frontend.

      const amount =
        Number(booking.totalAmount);


      // Use the stored eSewa transaction UUID
      const transactionUuid =
        booking.transactionUuid;


      // Create eSewa payment data

      const payment =
        paymentService.createPayment(
          amount,
          transactionUuid
        );


      return res.status(200).json({
        message:
          "eSewa payment initialized",

        data: payment,
      });


    } catch (error) {

      console.error(
        "Payment initiation error:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to initiate payment",
      });
    }
  }


  // ==========================================
  // ESEWA SUCCESS
  // ==========================================

  async esewaSuccess(
    req: Request,
    res: Response
  ) {
    try {

      const encodedData =
        req.query.data as string;


      if (!encodedData) {
        return res.status(400).json({
          message:
            "eSewa response data missing",
        });
      }


      // Decode Base64 response

      const data =
        paymentService.decodeResponse(
          encodedData
        );


      console.log(
        "eSewa response:",
        data
      );


      const {
        status,
        transaction_code,
        total_amount,
        transaction_uuid,
        product_code,
        signature,
      } = data;


   
      if (
        !status ||
        !transaction_code ||
        !total_amount ||
        !transaction_uuid ||
        !product_code ||
        !signature
      ) {
        return res.status(400).json({
          message:
            "Invalid eSewa response",
        });
      }


  

      const booking =
        await prisma.booking.findUnique({
          where: {
            transactionUuid:
              transaction_uuid,
          },
        });


      if (!booking) {
        return res.status(404).json({
          message:
            "Booking not found",
        });
      }


      // ======================================
      // PREVENT DUPLICATE PROCESSING
      // ======================================

      if (
        booking.paymentStatus === "PAID"
      ) {
        return res.redirect(
          `${paymentService.getFrontendUrl()}/payment/success?bookingId=${booking.id}`
        );
      }


      // ======================================
      // VERIFY SIGNATURE
      // ======================================

      const validSignature =
        paymentService.verifyResponseSignature(
          String(total_amount),
          transaction_uuid,
          product_code,
          signature
        );


      if (!validSignature) {
        return res.status(400).json({
          message:
            "Invalid eSewa signature",
        });
      }


      // ======================================
      // VERIFY PRODUCT CODE
      // ======================================

      if (
        product_code !==
        process.env.ESEWA_PRODUCT_CODE
      ) {
        return res.status(400).json({
          message:
            "Invalid eSewa product code",
        });
      }


      // ======================================
      // VERIFY AMOUNT
      // ======================================

      const bookingAmount =
        Number(booking.totalAmount);

      const esewaAmount =
        Number(total_amount);


      if (
        bookingAmount !== esewaAmount
      ) {
        return res.status(400).json({
          message:
            "Payment amount mismatch",
        });
      }


      // ======================================
      // CHECK PAYMENT STATUS
      // ======================================

      if (status !== "COMPLETE") {

        await prisma.booking.update({
          where: {
            id: booking.id,
          },

          data: {
            paymentStatus: "FAILED",
          },
        });


        return res.redirect(
          `${paymentService.getFrontendUrl()}/payment/failed?bookingId=${booking.id}`
        );
      }


      // ======================================
      // UPDATE PAYMENT + BOOKING
      // ======================================

      await prisma.$transaction(
        async (tx) => {

          // Create/update payment record

          await tx.payment.upsert({

            where: {
              bookingId: booking.id,
            },

            create: {

              bookingId:
                booking.id,

              provider:
                "ESEWA",

              transactionId:
                transaction_code,

              amount:
                booking.totalAmount,

              status:
                "PAID",

              paidAt:
                new Date(),
            },

            update: {

              transactionId:
                transaction_code,

              amount:
                booking.totalAmount,

              status:
                "PAID",

              paidAt:
                new Date(),
            },
          });


          // Confirm booking

          await tx.booking.update({

            where: {
              id: booking.id,
            },

            data: {

              status:
                "CONFIRMED",

              paymentStatus:
                "PAID",
            },
          });

        }
      );


      // ======================================
      // REDIRECT TO REACT
      // ======================================

      return res.redirect(
        `${paymentService.getFrontendUrl()}/payment/success?bookingId=${booking.id}`
      );


    } catch (error) {

      console.error(
        "eSewa success error:",
        error
      );

      return res.status(500).json({
        message:
          "Payment verification failed",
      });
    }
  }


  // ==========================================
  // ESEWA FAILURE
  // ==========================================

  async esewaFailure(
    req: Request,
    res: Response
  ) {
    try {

      const encodedData =
        req.query.data as string;


      // If eSewa doesn't return data

      if (!encodedData) {

        return res.redirect(
          `${paymentService.getFrontendUrl()}/payment/failed`
        );
      }


      // Decode response

      const data =
        paymentService.decodeResponse(
          encodedData
        );


      // IMPORTANT:
      // Use transaction_uuid
      // NOT data.id

      const transactionUuid =
        data.transaction_uuid;


      if (transactionUuid) {

        const booking =
          await prisma.booking.findUnique({
            where: {
              transactionUuid:
                transactionUuid,
            },
          });


        if (booking) {

          await prisma.booking.update({

            where: {
              id: booking.id,
            },

            data: {
              paymentStatus: "FAILED",
            },
          });

        }
      }


      return res.redirect(
        `${paymentService.getFrontendUrl()}/payment/failed`
      );


    } catch (error) {

      console.error(
        "eSewa failure error:",
        error
      );

      return res.redirect(
        `${paymentService.getFrontendUrl()}/payment/failed`
      );
    }
  }
}

export default new PaymentController();