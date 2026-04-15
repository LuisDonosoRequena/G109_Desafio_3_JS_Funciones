//function pintar(){
//     ele.style.backgroundColor = 'yellow'
// }

// const ele = document.getElementById("ele1")
// ele.addEventListener("click", pintar);

 //Modificar la funcion Pintar 
 // Para que reciba como argumento el ellemnto clickeado


 function pintar(elemento,color = 'green'){
     elemento.style.backgroundColor = color
 }

  const ele = document.getElementById("ele1")
  ele.addEventListener("click", ()  => {
    pintar(ele, 'yellow')
    }

);
