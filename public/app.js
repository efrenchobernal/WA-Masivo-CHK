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

    const telefono = contactos[0];

    const respuesta = await fetch("/api/enviar", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            telefono,

            mensaje

        })

    });

    const resultado = await respuesta.json();

    if (resultado.ok) {

        alert("Mensaje enviado correctamente.");

    } else {

        alert(resultado.error);

    }

});