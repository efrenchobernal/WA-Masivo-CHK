let pausado = false;
let detenido = false;
let contactos = [];

const excelFile = document.getElementById("excelFile");
const totalContactos = document.getElementById("totalContactos");
const btnEnviar = document.getElementById("btnEnviar");

excelFile.addEventListener("change", leerExcel);

function leerExcel(e) {

    const archivo = e.target.files[0];

    if (!archivo) return;

    const reader = new FileReader();

    reader.onload = function (event) {

        const data = new Uint8Array(event.target.result);

        const workbook = XLSX.read(data, { type: "array" });

        const hoja = workbook.Sheets[workbook.SheetNames[0]];

        const filas = XLSX.utils.sheet_to_json(hoja, { header: 1 });

        contactos = [];

        filas.forEach((fila, index) => {

            if (index === 0) return;

            if (fila[0]) {

                contactos.push(String(fila[0]).trim());

            }

        });

        contactos = [...new Set(contactos)];

        totalContactos.innerHTML = "Contactos cargados: " + contactos.length;

    };

    reader.readAsArrayBuffer(archivo);

}

btnEnviar.addEventListener("click", async () => {

    if (contactos.length === 0) {
        alert("No hay contactos.");
        return;
    }

    const mensaje = document.querySelector("textarea").value;

    if (mensaje.trim() === "") {
        alert("Escribe un mensaje.");
        return;
    }

    const estado = document.getElementById("estadoTexto");
    const contador = document.getElementById("contador");
    const barra = document.getElementById("barra");

    barra.max = contactos.length;

   for (let i = 0; i < contactos.length; i++) {

    if(detenido){

        estado.innerHTML="⛔ Detenido";

        break;

    }

    while(pausado){

        estado.innerHTML="⏸ Pausado";

        await new Promise(r=>setTimeout(r,500));

    }

    estado.innerHTML="📤 Enviando...";

        contador.innerHTML = (i + 1) + " / " + contactos.length;

        barra.value = i + 1;

        try {

            await fetch("/api/enviar", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    telefono: contactos[i],
                    mensaje

                })

            });

        } catch (e) {

            console.log(e);

        }

        const espera =
            Math.floor(Math.random() * (15000 - 8000 + 1)) + 8000;

        await new Promise(r => setTimeout(r, espera));

    }

    estado.innerHTML = "✅ Finalizado";

});
document.getElementById("btnPausar").onclick=()=>{

    pausado=true;

}

document.getElementById("btnContinuar").onclick=()=>{

    pausado=false;

}

document.getElementById("btnDetener").onclick=()=>{

    detenido=true;

}