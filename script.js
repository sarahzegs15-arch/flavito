function cambiarPantalla(id){

    document.querySelectorAll(".screen")
    .forEach(pagina=>{

        pagina.classList.add("oculto");

    });


    document.getElementById(id)
    .classList.remove("oculto");

}




// BOTONES


function abrir(){

    cambiarPantalla("clave");

}



function jugar(){

    cambiarPantalla("juego");

}






// JUEGO


let encontrados = 0;



const recuerdos = [

"Un pequeño abrazo guardado para cuando me extrañes 🐾",

"Una lucecita para recordarte que todo mejorará ⭐",

"Un poquito de cariño para tus días difíciles 🌸",

"Un lugar tranquilo donde puedas descansar ☁️",

"Encontraste mi mensaje secreto ✨"

];





function encontrar(elemento, numero){


if(elemento.classList.contains("recogida")){

return;

}



elemento.classList.add("recogida");



encontrados++;



document.getElementById("contador").innerHTML =

encontrados + " / 5";




document.getElementById("textoJuego").innerHTML =

recuerdos[numero];





if(encontrados === 5){


setTimeout(()=>{


cambiarPantalla("carta");


escribirCarta();



},1200);


}



}








// CARTA ORIGINAL


const carta = `

Sé que estas bajo mucho etsres ultimamente, y se que estas pasando por cosas que no son agradables, pero quiero que sepas que no estas solo, no estamos fisicamente cerca y eso me pesa muchisimo porque extraño tus abrazos y tu presencia en si, pero eso no significa que no te piense y me preocupe...


estoy y estaré contigo, y ya verás que algo bueno positivo vendrá, no dejaremos que esto se caiga, y aunque no sea el mejor momento en el que estas pensando en ir de compras, te prometo que haré lo posible para que podamos ser esa familia que disfruta de gastar y no mirar los precios.


haremos que esto funcione, eres una persona tan inteligente que ha sido capaz de lograr muchas cosas, y te sientes bloqueado por diversas situaciones y una de esas es tu espacio y que no estamos cerca, pero verás que todo mejorará


te amamos por quien eres, y esperamos que nos ames por lo que somos


eres una parte tan importante de mi mundo, gracias por esta hermosa familia

`;







function escribirCarta(){


let caja=document.getElementById("mensaje");


caja.innerHTML="";


let posicion=0;



let tiempo=setInterval(()=>{


caja.innerHTML += carta[posicion];


posicion++;



if(posicion >= carta.length){


clearInterval(tiempo);


}



},35);



}