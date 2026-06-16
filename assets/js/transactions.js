if (!sessionStorage.getItem("balance")) {
    sessionStorage.setItem("balance", 100000);
}

// SIMULAMOS EL BALANCE DE LA BASE DE DATOS
let balance = Number(sessionStorage.getItem("balance"));

// CAPTURAMOS EL ELEMENTO DEL DOM QUE MOSTRARÁ EL BALANCE
let balanceEl = document.getElementById("balance");

if (balanceEl) {
    // LE ASIGNAMOS AL ELEMENTO CAPTURADO EL VALOR DE balance
    balanceEl.innerText = balance.toLocaleString("es-CL");
}

// SIMULAR DATA DE REGISTROS DE TRANSACCIONES
let transacciones =
    JSON.parse(sessionStorage.getItem("transacciones"));

if (!transacciones) {

    transacciones = [
        {
            id: 1,
            glosa: "Depósito inicial",
            monto: 150000,
            ingreso: true
        },
        {
            id: 2,
            glosa: "Compra supermercado",
            monto: 50000,
            ingreso: false
        }
    ];

    sessionStorage.setItem(
        "transacciones",
        JSON.stringify(transacciones)
    );
}

// CAPTURAMOS LISTA DONDE SE AGREGARÁN LOS LI
const listaTransaccionesEl = document.getElementById("listaTransacciones");

if (listaTransaccionesEl) {
    // Usamos DocumentFragment para evitar reflows/repints múltiples
    const fragment = document.createDocumentFragment();

    for (const transaccion of [...transacciones].reverse()) {
        const li = document.createElement("li");
        li.className = "list-group-item list-group-item-action";

        if(transaccion.ingreso){
            //si ingreso tiene como valor true hacemos lo siguiente:
            li.classList.add("list-group-item-success");
        }else {
            //si es falso
            li.classList.add("list-group-item-danger");
        }

        const monto = transaccion.monto.toLocaleString("es-CL");
        li.textContent = `${transaccion.glosa} - $${monto}`;

        fragment.appendChild(li);
    }

    // Limpiamos la lista actual (si existe contenido) y insertamos el fragmento de una sola vez
    listaTransaccionesEl.innerHTML = "";
    listaTransaccionesEl.appendChild(fragment);
}
