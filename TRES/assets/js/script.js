
const diva = document.getElementById('a')
const divb = document.getElementById('b')
const divc = document.getElementById('c')
const divd = document.getElementById('d')
const newdiv = document.getElementById('key')



//la funcion Pinta al  hacer click pintar a Negro

function colorAnegro(evento) {
evento.target.style.backgroundColor = 'black';
}

//document.getElementById('a').addEventListener('click', colorAnegro);

diva.addEventListener('click',colorAnegro)
divb.addEventListener('click',colorAnegro)
divc.addEventListener('click',colorAnegro)
divd.addEventListener('click',colorAnegro)



