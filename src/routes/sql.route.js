import express from "express";
import sqlController from "../controllers/sql.controller.js";

const router = express.Router();

// QR FACTURA
router.get("/qrFactura/:id", sqlController.getQRFacturaControler);
// XML FACTURA
router.get("/xmlFactura/:id", sqlController.getXMLFacturaControler);

export default router;