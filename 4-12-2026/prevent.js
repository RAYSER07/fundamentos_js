/*
Target Prevent Default

event.target
event.currentTarget
event.preventDefault()
*/

let boton = document.getElementById("boton1");
function mostrarmensaje(event) {
  alert(event.target);
  //event.alert es el elemento que dispara el evento , en este caso el boton
}
boton.addEventListener("click", mostrarmensaje);
//el mensaje de alerta mostrara el elemento
//El mensaje mostrara algo como: [object HTMLButtonElment].

let div = document.getElementById("divBtn2");
function readmessage(e) {
  // recibe el evento como parametro
  alert(e.currentTarget); //utiliza el parametro del evento en este caso el div
  //event.currentTarget: es el elemento al qu se le asigno el evento en este caso el div
}
div.addEventListener("click", readmessage);
//el mensaje de alerta mostrara el elemento al que se le asigo el evento , en este caso el div
//El mensaje mostrara algo como: [object HTMLButtonElment].

let enlace = document.getElementById("link");
function blocklink(event) {
  event.preventdefault();
  // evita que se ejecuta la accion predeterminada del enlace que es redirigi a google
  alert("El enlace a sido bloqueado no se redgiera a google");
}
enlace.addEventListener("click", blocklink);
//al dar click al enlace, se mostrara un mensaje de alerta indicando que el enlace ha sido bloqueado y no se redirigiera a google
