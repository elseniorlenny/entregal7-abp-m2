if (!sessionStorage.getItem("balance")) {
    sessionStorage.setItem("balance", 100000);
}

let balance = Number(sessionStorage.getItem("balance"));

const balanceEl = document.getElementById("balance");
const buscarContactoEl = document.getElementById("buscarContacto");
const formSendMoneyEl = document.getElementById("formSendMoney");
const listaContactosEl = document.getElementById("listaContactos");

const btnAgregarContactoEl = document.getElementById("btnAgregarContacto");
const contactoFormEl = document.getElementById("contactoForm");

const btnGuardarContactoEl = document.getElementById("btnGuardarContacto");
const nombreContactoEl = document.getElementById("nombreContacto");
const aliasContactoEl = document.getElementById("aliasContacto");
const numeroCuentaEl = document.getElementById("numeroCuenta");
const bancoContactoEl = document.getElementById("bancoContacto");

const contactos = [
    {
        id: 1,
        nombre: "Juan Perez",
        cbu: "123456789",
        alias: "juan.perez",
        banco: "Banco Estado",
    },
    {
        id: 2,
        nombre: "Camila Soto",
        cbu: "987654321",
        alias: "camila.soto",
        banco: "Banco de Chile",
    },
];

function formatearCLP(monto) {
    return `CLP $${monto.toLocaleString("es-CL")}`;
}


if (btnAgregarContactoEl && contactoFormEl) {
    btnAgregarContactoEl.addEventListener("click", function () {
        contactoFormEl.classList.remove("d-none");
    });
}


function actualizarBalance() {
    if (balanceEl) {
        balanceEl.textContent = formatearCLP(balance);
    }
}

function cargarContactos(listaContactos) {
    let acumuladorLi = "";

    for (const contacto of listaContactos) {
        const { id, nombre, cbu, alias, banco } = contacto;

        acumuladorLi += `
            <li class="list-group-item">
                <input class="form-check-input me-1" type="radio" name="contacto" value="${cbu}" id="contacto${id}" required>
                <label class="form-check-label" for="contacto${id}">
                    ${nombre}, CBU: ${cbu}, Alias: ${alias}, Banco: ${banco}
                </label>
            </li>
        `;
    }

    if (listaContactosEl) {
        listaContactosEl.innerHTML = acumuladorLi;
    }
}

actualizarBalance();
cargarContactos(contactos);

if (buscarContactoEl) {
    buscarContactoEl.addEventListener("input", function () {
        const textoBusqueda = buscarContactoEl.value.toLowerCase();

        const contactosFiltrados = contactos.filter(function (contacto) {
            const nombre = contacto.nombre.toLowerCase();
            const alias = contacto.alias.toLowerCase();
            const banco = contacto.banco.toLowerCase();
            const cbu = contacto.cbu;

            return (
                nombre.includes(textoBusqueda) ||
                alias.includes(textoBusqueda) ||
                banco.includes(textoBusqueda) ||
                cbu.includes(textoBusqueda)
            );
        });

        cargarContactos(contactosFiltrados);
    });
}

if (formSendMoneyEl) {
    formSendMoneyEl.addEventListener("submit", function (event) {
        event.preventDefault();

        const dataFormulario = new FormData(formSendMoneyEl);
        const monto = Number(dataFormulario.get("monto"));
        const cbuContacto = dataFormulario.get("contacto");

        if (!cbuContacto) {
            alert("Debe seleccionar un contacto.");
            return;
        }

        if (!monto || monto < 500) {
            alert("El monto minimo para transferir es CLP $500.");
            return;
        }

        const confirmacion = confirm(`Esta seguro de transferir ${formatearCLP(monto)}?`);

        if (!confirmacion) {
            return;
        }

        if (balance >= monto) {
            balance -= monto;
            
            sessionStorage.setItem("balance", balance);

            const contactoSeleccionado = contactos.find(
                contacto => contacto.cbu === cbuContacto
            );

            const transacciones =
                JSON.parse(sessionStorage.getItem("transacciones")) || [];

            transacciones.push({
                id: Date.now(),
                glosa: `Transferencia a ${contactoSeleccionado.nombre}`,
                monto: monto,
                ingreso: false
            });

            sessionStorage.setItem(
                "transacciones",
                JSON.stringify(transacciones)
            );

            actualizarBalance();

            alert(`Transferencia realizada correctamente.\nMonto: ${formatearCLP(monto)}\nCuenta destino: ${cbuContacto}\nNuevo saldo: ${formatearCLP(balance)}`);

            formSendMoneyEl.reset();
            cargarContactos(contactos);
        } else {
            alert("Saldo insuficiente para realizar la transferencia.");
        }
    });
}

if (btnGuardarContactoEl) {
    btnGuardarContactoEl.addEventListener("click", function () {

        const nombre = nombreContactoEl.value.trim();
        const alias = aliasContactoEl.value.trim();
        const cbu = numeroCuentaEl.value.trim();
        const banco = bancoContactoEl.value.trim();

        if (!nombre || !alias || !cbu || !banco) {
            alert("Debe completar todos los campos.");
            return;
        }

        const nuevoContacto = {
            id: contactos.length + 1,
            nombre,
            alias,
            cbu,
            banco
        };

        contactos.push(nuevoContacto);

        cargarContactos(contactos);

        nombreContactoEl.value = "";
        aliasContactoEl.value = "";
        numeroCuentaEl.value = "";
        bancoContactoEl.value = "";

        contactoFormEl.classList.add("d-none");

        alert("Contacto agregado correctamente.");
    });
}