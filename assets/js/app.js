// Comenzamos con un contador
// Parte en 0 y va guardando productos que se van agregando

let contador = 0;

// Seleccionamos los botones que agregué en los productos 
// llamamos (".add")

const botones = document.querySelectorAll(".add");

// Aqui declaramos la constante cart-count que esta en el html
//  "<span id ="cart-count>0</span>"

const cartCount = document.getElementById("cart-count");

// Se recorren los botones a traves de funcion flecha
botones.forEach(boton => {
    // cuando alguien hace click se le va a agregando al contador
    // del carrito 
    boton.addEventListener("click", () => {
        // es lo mismo que contador=contador+1
        contador++;
        //por ultimo este cambia el contador visible en la pantalla
        cartCount.textContent = contador;
    })
})

// funcion flecha para que al hacer scroll se pueda volver inmediatamete Arriba

const IrArriba = document.getElementById('ir-arriba');
//Mostrar el boton cuando se hace scroll hacia abajo
window.addEventListener('scroll', () => {
    if(window.scrollY > 200) {
        IrArriba.style.display = 'block';
    } else {
        IrArriba.style.display = 'none';
    }
});

//Scroll suave al hacer click 
IrArriba.addEventListener('click', () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
});

