const { Client, LocalAuth, MessageMedia } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

class WhatsAppService {

    constructor() {

        this.client = new Client({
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

        this.inicializar();

    }

    inicializar() {

        this.client.on("qr", qr => {

            console.clear();
            console.log("\nEscanea el QR:\n");
            qrcode.generate(qr, { small: true });

        });

        this.client.on("authenticated", () => {

            console.log("✅ Sesión guardada");

        });

        this.client.on("ready", () => {

            console.log("✅ WhatsApp conectado");

        });
this.client.on("disconnected", reason => {
    console.log("⚠️ WhatsApp desconectado:", reason);
});
        this.client.initialize().catch(err => {
    console.error("❌ Error al inicializar WhatsApp:");
    console.error(err);
});

    }

    async enviarTexto(numero, mensaje) {

        await this.client.sendMessage(numero + "@c.us", mensaje);

    }

}

module.exports = new WhatsAppService();