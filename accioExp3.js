const inputNombre = document.getElementById('nombre');
const inputPass = document.getElementById('pass');
const iris = document.getElementById('iris');


inputNombre.addEventListener('focus', () => {
    iris.style.backgroundColor = 'orange'; 
});

inputPass.addEventListener('focus', () => {
    iris.style.backgroundColor = 'red'; 
});


document.addEventListener('click', (event) => {
    if (!event.target.classList.contains('input-field')) {
        iris.style.backgroundColor = 'blue';
    }
}, true);