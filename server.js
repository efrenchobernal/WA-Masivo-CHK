const express = require("express");
const path = require("path");
const whatsapp = require("./services/WhatsAppService");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/api/enviar", async (req, res) => {

    try {

        const { telefono, mensaje } = req.body;

        await whatsapp.enviarTexto(telefono, mensaje);

        res.json({
            ok: true
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            ok: false,
            error: error.message
        });

    }

});

app.listen(PORT, () => {

    console.log("");
    console.log("=================================");
    console.log(" WA Masivo CHK");
    console.log(" http://localhost:3000");
    console.log("=================================");

});