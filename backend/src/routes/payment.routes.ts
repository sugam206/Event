import { Router } from "express";

import PaymentController
  from "../controller/payment.controller.js";

const router = Router();


router.post(
  "/initiate",
  PaymentController.initiate
);


router.get(
  "/esewa/success",
  PaymentController.esewaSuccess
);


router.get(
  "/esewa/failure",
  PaymentController.esewaFailure
);


export default router;