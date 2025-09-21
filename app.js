let intentos = 1;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
let numeroSecreto = generarNumeroSecreto();
//console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML =  document.querySelector(elemento); 
    elementoHTML.innerHTML = texto;
    return;
}

asignarTextoElemento("h1","Juego del número secreto");
asignarTextoElemento("p",`Indica un número entero del 1 al ${numeroMaximo}.`);

console.log(numeroSecreto);
console.log(intentos);
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento("p",
            `Felicidades, acertaste en ${intentos} ${(intentos == 1) ? "intento" : "intentos"}.`);
            document.getElementById("reiniciar").removeAttribute("disabled");
        }else {
            //el usuario no acertó
             if (numeroDeUsuario > numeroSecreto) {
                asignarTextoElemento ("p", "El número secreto es menor, intenta de nuevo.");
        }else {
                asignarTextoElemento ("p", "El número secreto es mayor, intenta de nuevo.");
        }
        }
        intentos++; 
        limpiarCaja();
        

    //boolean
    return;
}

function limpiarCaja() {
    let valorCaja = document.querySelector("#valorUsuario").value = "";
    
} 

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
      /*math random es para generar un numero pseudoaleatorio decimal, al mult. por n, se 
      multiplica por el numero máximo que queremos, en este caso es 10, y al ponerle math floor
      para que nos retorne la paarte entera, se le pone el +1 porque si hacemos un intento,
      ya seria +1 intento*/ 
      //si el nnumero generado esta incuuido en la lista
      //si ya se sortearon todos los numeros
      if(listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p","Felicidades, adivinaste todos los números disponibles.");
      } else {
      if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
      } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
      }
    }
}



function condicionesIniciales() {
asignarTextoElemento("h1","Juego del número secreto");
asignarTextoElemento("p",`Indica un número entero del 1 al ${numeroMaximo}.`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;

}


function reiniciarJuego() {
   //primero hay que limpiar la caja dobnde se pone el numero, lin. 33.
   limpiarCaja();
   /*hay que reiniciar el msj de inicio "indica un num...", despues generar el numero aleatorio
   y reiniciar el conteo de intentos*/
   condicionesIniciales();
   //deshabilitar el botón de nuevo juego
   /* como es querryselector hay q poner el valor con #, y como vamos a "setear" un atributo
   se necesitan dos cosas, al q nos referimos, que es disabled y el valor al que lo camba¿iaremos
   que en este caso es "true"*/
   document.querySelector("#reiniciar").setAttribute("disabled", "true");

}




/*parse int es para cambiar un string a un int (entero)*/
    //console.log(typeof(numeroDeUsuario));
    /*type of se utiliza para saber de que tipo es el valor que nos esta regresando, si es 
    del tipo string, number, boolean, etc.*/
    /*console.log(numeroSecreto);
    console.log(typeof(numeroSecreto));
    console.log(numeroDeUsuario);*/ 
    /*los tres = es para que mi codigo lea que deben ser igual en valor y en tipo, ej
    5 = 5 y number = number*/