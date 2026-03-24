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
    boton.addEventListener("click", () => {
        contador++;
        cartCount.textContent = contador;
    })
})