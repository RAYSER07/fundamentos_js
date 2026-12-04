/* Eventos 
los eventos mas comuens son:click ,mouseover,mouseout,keydownkeyup,change,submit,load,unload,focus,bletc.


los eventos son acciones que ocurren en el navegador, como hacer click en un boton, mover el mouse sobre u elemento  presionar una tecla, cambiar el valor de un campo de formulario enviar un formulario cargar una pagina, etc.
*/

//agregar un evento escuchar al presionar el boton con id boton 1
let boton = document.getElementById("boton1");
boton.addEventListener("click", function () {
  alert("¡haz hecho un clic en el boton!");
});

let botonazul = document.getElementById("boton2");
function mostarmensaje() {
  alert("¡haz hecho un clic en el boton!");
}
botonazul.addEventListener("click", mostarmensaje);

//agregar un evento escucha al pasar el mouse sobre el titulo
let pasarencima = document.getElementById("titulo");
function mostrarencima() {
  alert("¡haz pasado el mouse sobre el titulo!");
}
pasarencima.addEventListener("mouseover", mostrarencima);

