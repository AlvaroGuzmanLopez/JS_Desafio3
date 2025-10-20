// Ejercicio 2.1 - 2.2 - 2.3

function pintar(element, color = 'green') {
    if (element) {
        element.style.backgroundColor = color
    }
}

const ele = document.getElementById("ele1");

if (ele) {
    ele.addEventListener("click", () => {
        pintar(ele, 'yellow');
    });
}

// Ejercicio 3.2

const caja1 = document.getElementById("div1");
const caja2 = document.getElementById("div2");
const caja3 = document.getElementById("div3");
const caja4 = document.getElementById("div4");

if (caja1) {  
    caja1.addEventListener("click", () => {
        pintar(caja1, 'black');
    });
}

if (caja2) {
    caja2.addEventListener("click", () => {
        pintar(caja2, 'black');
    });
}

if (caja3) {
    caja3.addEventListener("click", () => {
        pintar(caja3, 'black');
    });
}

if (caja4) {
    caja4.addEventListener("click", () => {
        pintar(caja4, 'black');
    });
}

// Ejercicio 3.3


let colorActual = 'white';

const keyDiv = document.getElementById("key");

document.addEventListener('keydown', function (event) {
    if (event.key === 'a') {
        colorActual = 'pink';
    } else if (event.key === 's') {
        colorActual = 'orange';
    } else if (event.key === 'd') {
        colorActual = 'skyblue';
    }
    
    if (keyDiv) {
        keyDiv.style.backgroundColor = colorActual;
    }

    // Crear un nuevo div según las teclas q, w, e
    if (event.key === 'q' || event.key === 'w' || event.key === 'e') {
        const nuevoDiv = document.createElement('div');
        nuevoDiv.style.width = '200px';
        nuevoDiv.style.height = '200px';
        nuevoDiv.style.border = '1px solid black';

        if (event.key === 'q') {
            nuevoDiv.style.backgroundColor = 'purple';
        } else if (event.key === 'w') {
            nuevoDiv.style.backgroundColor = 'gray';
        } else if (event.key === 'e') {
            nuevoDiv.style.backgroundColor = 'brown';
        }

        // Agregar el nuevo div al cuerpo del documento
        document.body.appendChild(nuevoDiv);
    }


});







