/* =====================================================
   VARIABLES GLOBALES (DATOS SIMULADOS)
===================================================== */

// Usuario simulado para inicio de sesión
let usuarios = [
  { usuario: "edm.admin", password: "Alke.1234" }
];

// Datos del usuario
const nombreUsuario = "Elizabeth";
const numeroCuenta = "00123456789";

// Saldo inicial
let saldo = 200000;

// Transacciones
let transacciones = [];

// Contactos
let contactos = [
  "Juan Pérez",
  "María González",
  "Pedro Soto",
  "Ana López"
];

// Transacciones simuladas para pantalla últimos movimientos
transacciones = [
  {
    tipo: "Depósito",
    monto: 300000,
    detalle: "Depósito inicial",
    fecha: "03/11/2025"
  },
  {
    tipo: "Envío",
    monto: 50000,
    detalle: "Juan Pérez",
    fecha: "07/11/2025"
  },
  {
    tipo: "Envío",
    monto: 30000,
    detalle: "María González",
    fecha: "25/11/2025"
  },
  {
    tipo: "Pago",
    monto: 20000,
    detalle: "Pago de servicios",
    fecha: "07/12/2025"
  }
];

/* =====================================================
   FUNCIONES GENERALES
===================================================== */

// Mostrar saldo
function mostrarSaldo() {
  if ($("#saldo").length) {
    $("#saldo").text(saldo);
  }
}

// Mostrar datos del usuario
function mostrarDatosUsuario() {
  if ($("#nombre-usuario").length) {
    $("#nombre-usuario").text(nombreUsuario);
  }

  if ($("#numero-cuenta").length) {
    $("#numero-cuenta").text(numeroCuenta);
  }
}

// Agregar transacción
function agregarTransaccion(tipo, monto, detalle = "") {
  const fecha = new Date().toLocaleDateString();

  transacciones.unshift({
    tipo,
    monto,
    detalle,
    fecha
  });

  mostrarTransacciones();
}

// Mostrar historial
function mostrarTransacciones() {
  const lista = $("#lista-transacciones");

  if (!lista.length) return;

  lista.empty();

  if (transacciones.length === 0) {
    lista.append('<li class="list-group-item">Sin movimientos aún</li>');
    return;
  }

  transacciones.forEach(t => {
    lista.append(`
      <li class="list-group-item d-flex justify-content-between">
        <div>
          <strong>${t.tipo}</strong>
          ${t.detalle ? " - " + t.detalle : ""}
          <br>
          <small>${t.fecha}</small>
        </div>
        <span>$${t.monto}</span>
      </li>
    `);
  });
}


/* =====================================================
   AGREGAR CONTACTO
===================================================== */

// Cargar contactos en el select
function cargarContactos() {
  const select = $("#contacto");

  if (!select.length) return;

  select.empty();
  select.append('<option value="">Seleccione un contacto</option>');

  contactos.forEach(nombre => {
    select.append(`<option value="${nombre}">${nombre}</option>`);
  });
}


/* =====================================================
   LOGIN
===================================================== */

$(document).on("submit", "#login-form", function (e) {
  e.preventDefault();

  const usuario = $("#usuario").val();
  const password = $("#password").val();

  $("#login-success").addClass("d-none");
  $("#login-error").addClass("d-none");

  const valido = usuarios.some(
    u => u.usuario === usuario && u.password === password
  );

  if (valido) {
    $("#login-success").removeClass("d-none");

    setTimeout(() => {
      window.location.href = "menu.html";
    }, 1500);
  } else {
    $("#login-error").removeClass("d-none");
  }
});


/* =====================================================
   SIMULACIÓN DE REGISTRO
===================================================== */

$(document).on("submit", "#register-form", function (e) {
  e.preventDefault();

  const usuario = $("#reg-usuario").val().trim();
  const password = $("#reg-password").val();
  const confirm = $("#reg-password-confirm").val();

  if (!usuario || !password || !confirm) {
    $("#register-msg")
      .text("Completa todos los campos")
      .removeClass("d-none")
      .addClass("text-danger");
    return;
  }

  if (password !== confirm) {
    $("#register-msg")
      .text("Las contraseñas no coinciden")
      .removeClass("d-none")
      .addClass("text-danger");
    return;
  }

  const existe = usuarios.some(u => u.usuario === usuario);

  if (existe) {
    $("#register-msg")
      .text("El usuario ya existe")
      .removeClass("d-none")
      .addClass("text-danger");
    return;
  }

  usuarios.push({ usuario, password });

  $("#register-msg")
    .text("Registro exitoso. Ahora puedes iniciar sesión")
    .removeClass("d-none text-danger")
    .addClass("text-success");

  $("#register-form")[0].reset();
});


/* =====================================================
   DEPÓSITO
===================================================== */

$(document).on("submit", "#deposit-form", function (e) {
  e.preventDefault();

  const monto = parseInt($("#monto-deposito").val());

  if (isNaN(monto) || monto <= 0) {
    $("#deposit-msg")
      .text("Ingresa un monto válido")
      .removeClass("d-none")
      .addClass("text-danger");
    return;
  }

  saldo += monto;
  agregarTransaccion("Depósito", monto);
  mostrarSaldo();

  $("#deposit-msg")
    .text("Depósito realizado con éxito")
    .removeClass("d-none text-danger")
    .addClass("text-success");

  $("#monto-deposito").val("");
});


/* =====================================================
   ENVÍO DE DINERO
===================================================== */

$(document).on("submit", "#send-form", function (e) {
  e.preventDefault();

  const contacto = $("#contacto").val();
  const monto = parseInt($("#monto-envio").val());

  if (!contacto || isNaN(monto) || monto <= 0) {
    $("#send-msg")
      .text("Completa los datos correctamente")
      .removeClass("d-none")
      .addClass("text-danger");
    return;
  }

  if (monto > saldo) {
    $("#send-msg")
      .text("Saldo insuficiente")
      .removeClass("d-none")
      .addClass("text-danger");
    return;
  }

  saldo -= monto;
  agregarTransaccion("Envío", monto, contacto);
  mostrarSaldo();

  $("#send-msg")
    .text("Transferencia realizada con éxito")
    .removeClass("d-none text-danger")
    .addClass("text-success");

  $("#monto-envio").val("");
});

/* =====================================================
   NUEVO CONTACTO ENVÍO DE DINERO
===================================================== */

$(document).on("click", "#btn-nuevo-contacto", function () {
  $("#nuevo-contacto-form").toggleClass("d-none");
});

$(document).on("click", "#guardar-contacto", function () {
  const nuevo = $("#nuevo-contacto").val().trim();

  if (nuevo === "") {
    alert("Ingresa un nombre válido");
    return;
  }

  contactos.push(nuevo);
  cargarContactos();

  $("#nuevo-contacto").val("");
  $("#nuevo-contacto-form").addClass("d-none");
});


/* =====================================================
   INFORMACIÓN DE INICIO
===================================================== */

$(document).ready(function () {
  mostrarSaldo();
  mostrarTransacciones();
  mostrarDatosUsuario();
});


/* =====================================================
   CERRAR SESIÓN
===================================================== */

$(document).on("click", "#logout", function (e) {
  e.preventDefault();

  if (confirm("¿Deseas cerrar sesión?")) {
    window.location.href = "index.html";
  }
});