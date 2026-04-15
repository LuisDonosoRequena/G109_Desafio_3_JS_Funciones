
//const diva = document.getElementById('a')
//const divb = document.getElementById('b')
//const divc = document.getElementById('c')
//const divd = document.getElementById('d')
const keydiv = document.getElementById('key')

//Cambiar de color por teclado

document.addEventListener('keydown', function (event) {
if (event.key === 'a') {
        keydiv.style.backgroundColor = 'pink'
} else if (event.key === 's') {
        keydiv.style.backgroundColor = 'orange'
} else if (event.key === 'd') {
        keydiv.style.backgroundColor = 'skyblue'
} else if (event.key === 'q') {
        crearNuevoDiv('purple')
}  else if (event.key === 'w') {
        crearNuevoDiv('gray')
}  else if (event.key === 'e') {
        crearNuevoDiv('brown')
}

})

function crearNuevoDiv(color){
   const nuevodiv = document.createElement('div')
   nuevodiv.style.backgroundColor = color
   document.body.appendChild(nuevodiv)
    }
