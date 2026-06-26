const express = require("express");
const path = require("path");
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: "./sessions"
    }),
    puppeteer: {
        headless: false,
        args: [
            "--no-sandbox",
            "--disable-setuid-sandbox"
        ]
    }
});

client.on("qr", (qr) => {

    console.clear();

    console.log("");
    console.log("====================================");
    console.log("ESCANEA EL QR CON WHATSAPP");
    console.log("====================================");
    console.log("");

    qrcode.generate(qr, { small: true });

});

client.on("ready", () => {

    console.log("");
    console.log("====================================");
    console.log("✅ WHATSAPP CONECTADO");
    console.log("====================================");

});

client.on("authenticated", () => {

    console.log("✅ Sesión guardada");

});

client.on("auth_failure", msg => {

    console.log("❌ Error de autenticación");
    console.log(msg);

});

client.initialize();

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "public", "index.html"));

});
app.use(express.json());

app.post("/api/enviar", async (req, res) => {

    try {

        const { telefono, mensaje } = req.body;

        const numero = telefono + "@c.us";

        await client.sendMessage(numero, mensaje);

        res.json({
            ok: true
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            ok: false,
            error: error.message
        });

    }

});
app.listen(PORT, () => {

    console.log("");
    console.log("====================================");
    console.log("WA Masivo CHK");
    console.log("http://localhost:3000");
    console.log("====================================");

});