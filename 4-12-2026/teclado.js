/*
evenos del teclado: keypress,k y keydown cada tecla tiene asignado un codigo ascii el cual es un numero que representa  
*/
let texto1 = document.getElementById("mitexto");

function vernumero(event) {
  if (event.keyCode < 48 || event.keyCode > 57) {
    //propiedad obsoleta no se recomineda su uso para funcionar en todos los navegadores
    event.preventDefault();
  }
}

texto1.addEventListener("keydown", vernumero);

let numeros = document.getElementById("mynumber");
function verificarnumero(event) {
  const regex = /^[0-9]$/;
  if (!regex.test(event.key) && event.key.length === 1) {
    event.preventDefault();
  }
}

numeros.addEventListener("keydown", verificarnumero);

let documentoNUIP = document.getElementById("identificacion");
function ValidarNUIP(event) {
  const teclaspermitidas = [
    "Backspace",
    "Delete",
    "ArrowLeft",
    "ArrowRight",
    "Tab",
  ];
  if (
    (event.key < "0" || event.key > "9") &&
    !teclaspermitidas.includes(event.key)
  ) {
    event.preventDefault();
  }
}
documentoNUIP.addEventListener("keydown", ValidarNUIP);

documentoNUIP.addEventListener("keyup", function (event) {
  console.log("tecla oprimida: ", event.target.value);
});

documentoNUIP.addEventListener("keypress", function (event) {
  console.log("caracter ingresado por el usuario: ", event.key);
});

let textarea = document.getElementById("catchkey");
let textuser = "";
let readonlyarea = document.getElementById("readkey");

function validartexto(event) {
  const regex = /^[a-zA-Z\s]$/;
  const teclaspermitidas = [
    "Backspace",
    "Delete",
    "ArrowLeft",
    "ArrowRight",
    "Tab",
  ];

  if (!regex.test(event.key) && !teclaspermitidas.includes(event.key)) {
    event.preventDefault();
  }
}

textarea.addEventListener("keydown", validartexto);

textarea.addEventListener("keyup", function (event) {
  textuser = event.target.value;
  console.log("texto ingresado por el usuario", event.target.value);
  readonlyarea.value = textuser;
});

textarea.addEventListener("keypress", function (event) {
  console.log("caracter ingresado por el usuario:", event.key);
});
