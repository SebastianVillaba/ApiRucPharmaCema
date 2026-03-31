import express from "express";
import sqlController from "../controllers/sql.controller.js";

const router = express.Router();

// QR FACTURA
router.get("/qrFactura/:id", sqlController.getQRFacturaControler);
// XML FACTURA
router.get("/xmlFactura/:id", sqlController.getXMLFacturaControler);

// QR NOTA DE CREDITO
router.get("/qrNotaCredito/:id", sqlController.getQRNotaCreditoControler);
// XML NOTA DE CREDITO
router.get("/xmlNotaCredito/:id", sqlController.getXMLNotaCreditoControler);

// QR REMISION
router.get("/qrRemision/:id", sqlController.getQRRemisionControler);
// XML REMISION
router.get("/xmlRemision/:id", sqlController.getXMLRemisionControler);

export default router;