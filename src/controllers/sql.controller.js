// IMPORT DE PAQUETES
import xmlgen from "facturacionelectronicapy-xmlgen";
import xmlsign from "facturacionelectronicapy-xmlsign";
import qrgen from "facturacionelectronicapy-qrgen";
import xml2js from "xml2js";

// IMPORT DE FUNCIONES
import { getParamData, getParams } from "../utils/xmlGeneratorTest.js";
// VARIABLE
import { configuracionGlobal } from "../../config/configRoute.js";
import { getDataRemision, getParamsRemision } from "../utils/xmlGeneratorRemision.js";
import { getDataCredito, getParamsCredito } from "../utils/xmlGeneratorNotaCredito.js";

const config = {
  test: false
}

const getQRFacturaControler = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ mensaje: "Faltan parámetros: id" });
    }

    const parametros = await getParams(id);
    const data = await getParamData(id);

    console.log("Estos son los parametros: ", parametros);
    console.log("Estos son data: ", data);
    

    console.log("Tipo de procedimineto: ", data.tipoDocumento);
    console.log("Id de la transaccion: ", id);
    console.log("Fecha de la transaccion: ", new Date().toLocaleString());

    if (parametros && data) {
      const xml = await xmlgen.default.generateXMLDE(parametros, data, config);
      const xmlFirmado = await xmlsign.default.signXML(xml, configuracionGlobal.firma, configuracionGlobal.claveFirma, true)
      .catch(err => console.error("Error al firmar XML:", err));
  
      const QrFinal = await qrgen.default.generateQR(xmlFirmado, configuracionGlobal.idcsc, configuracionGlobal.csc, configuracionGlobal.ambiente);
  
      const parser = new xml2js.Parser({
        explicitArray: false,
        tagNameProcessors: [xml2js.processors.stripPrefix],
      });
  
      parser.parseString(QrFinal, (err, result) => {
        if (err) {
          console.error("Error al parsear el XML:", err);
          return;
        }
        const qrString = result.rDE.gCamFuFD.dCarQR;
        res.status(200).send(qrString);
      });
    }
  } catch (err) {
    console.error("Error en getDataString:", err);
    res.status(500).json({
      error: "Error al en getXMLControler: ",
      mensaje: err.message,
    });
  }
};

const getXMLFacturaControler = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ mensaje: "Faltan parámetros: id" });
    }

    const parametros = await getParams(id);
    const data = await getParamData(id);

    console.log("Tipo de procedimineto: ", data.tipoDocumento);
    console.log("Id de la transaccion: ", id);
    console.log("Fecha de la transaccion: ", new Date().toLocaleString());

    if (parametros && data) {
      const xml = await xmlgen.default.generateXMLDE(parametros, data);
      const xmlFirmado = await xmlsign.default.signXML(xml, configuracionGlobal.firma, configuracionGlobal.claveFirma, true)
      .catch(err => console.error("Error al firmar XML:", err));
  
      const QrFinal = await qrgen.default.generateQR(xmlFirmado, configuracionGlobal.idcsc, configuracionGlobal.csc, configuracionGlobal.ambiente)
  
      res.status(200).send(QrFinal);
    }
  } catch (err) {
    console.error("Error en getDataString:", err);
    res.status(500).json({
      error: "Error al en getXMLControler: ",
      mensaje: err.message,
    });
  }
};

const getQRRemisionControler = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ mensaje: "Faltan parámetros: id" });
    }

    const parametros = await getParamsRemision(id);
    const data = await getDataRemision(id);

    console.log("Estos son los parametros: ", parametros);
    console.log("Estos son data: ", data);
    

    console.log("Tipo de procedimineto: ", data.tipoDocumento);
    console.log("Id de la transaccion: ", id);
    console.log("Fecha de la transaccion: ", new Date().toLocaleString());

    if (parametros && data) {
      const xml = await xmlgen.default.generateXMLDE(parametros, data, config);
      const xmlFirmado = await xmlsign.default.signXML(xml, configuracionGlobal.firma, configuracionGlobal.claveFirma, true)
      .catch(err => console.error("Error al firmar XML:", err));
  
      const QrFinal = await qrgen.default.generateQR(xmlFirmado, configuracionGlobal.idcsc, configuracionGlobal.csc, configuracionGlobal.ambiente);
  
      const parser = new xml2js.Parser({
        explicitArray: false,
        tagNameProcessors: [xml2js.processors.stripPrefix],
      });
  
      parser.parseString(QrFinal, (err, result) => {
        if (err) {
          console.error("Error al parsear el XML:", err);
          return;
        }
        const qrString = result.rDE.gCamFuFD.dCarQR;
        res.status(200).send(qrString);
      });
    }
  } catch (err) {
    console.error("Error en getDataString:", err);
    res.status(500).json({
      error: "Error al en getXMLControler: ",
      mensaje: err.message,
    });
  }
};

const getXMLRemisionControler = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ mensaje: "Faltan parámetros: id" });
    }

    const parametros = await getParamsRemision(id);
    const data = await getDataRemision(id);

    console.log("Tipo de procedimineto: ", data.tipoDocumento);
    console.log("Id de la transaccion: ", id);
    console.log("Fecha de la transaccion: ", new Date().toLocaleString());

    if (parametros && data) {
      const xml = await xmlgen.default.generateXMLDE(parametros, data);
      const xmlFirmado = await xmlsign.default.signXML(xml, configuracionGlobal.firma, configuracionGlobal.claveFirma, true)
      .catch(err => console.error("Error al firmar XML:", err));
  
      const QrFinal = await qrgen.default.generateQR(xmlFirmado, configuracionGlobal.idcsc, configuracionGlobal.csc, configuracionGlobal.ambiente)
  
      res.status(200).send(QrFinal);
    }
  } catch (err) {
    console.error("Error en getDataString:", err);
    res.status(500).json({
      error: "Error al en getXMLControler: ",
      mensaje: err.message,
    });
  }
};

const getQRNotaCreditoControler = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ mensaje: "Faltan parámetros: id" });
    }

    const parametros = await getParamsCredito(id);
    const data = await getDataCredito(id);

    console.log("Tipo de procedimineto: ", data.tipoDocumento);
    console.log("Id de la transaccion: ", id);
    console.log("Fecha de la transaccion: ", new Date().toLocaleString());

    if (parametros && data) {
      const xml = await xmlgen.default.generateXMLDE(parametros, data, config);
      const xmlFirmado = await xmlsign.default.signXML(xml, configuracionGlobal.firma, configuracionGlobal.claveFirma, true)
      .catch(err => console.error("Error al firmar XML:", err));
  
      const QrFinal = await qrgen.default.generateQR(xmlFirmado, configuracionGlobal.idcsc, configuracionGlobal.csc, configuracionGlobal.ambiente);
  
      const parser = new xml2js.Parser({
        explicitArray: false,
        tagNameProcessors: [xml2js.processors.stripPrefix],
      });
  
      parser.parseString(QrFinal, (err, result) => {
        if (err) {
          console.error("Error al parsear el XML:", err);
          return;
        }
        const qrString = result.rDE.gCamFuFD.dCarQR;
        res.status(200).send(qrString);
      });
    }
  } catch (err) {
    console.error("Error en getDataString:", err);
    res.status(500).json({
      error: "Error al en getXMLControler: ",
      mensaje: err.message,
    });
  }
};
const getXMLNotaCreditoControler = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ mensaje: "Faltan parámetros: id" });
    }

    const parametros = await getParamsCredito(id);
    const data = await getDataCredito(id);

    console.log("Tipo de procedimineto: ", data.tipoDocumento);
    console.log("Id de la transaccion: ", id);
    console.log("Fecha de la transaccion: ", new Date().toLocaleString());

    if (parametros && data) {
      const xml = await xmlgen.default.generateXMLDE(parametros, data);
      const xmlFirmado = await xmlsign.default.signXML(xml, configuracionGlobal.firma, configuracionGlobal.claveFirma, true)
      .catch(err => console.error("Error al firmar XML:", err));
  
      const QrFinal = await qrgen.default.generateQR(xmlFirmado, configuracionGlobal.idcsc, configuracionGlobal.csc, configuracionGlobal.ambiente)
  
      res.status(200).send(QrFinal);
    }
  } catch (err) {
    console.error("Error en getDataString:", err);
    res.status(500).json({
      error: "Error al en getXMLControler: ",
      mensaje: err.message,
    });
  }
};


export default {
  getQRFacturaControler,
  getXMLFacturaControler,
  getQRRemisionControler,
  getXMLRemisionControler,
  getQRNotaCreditoControler,
  getXMLNotaCreditoControler
};
