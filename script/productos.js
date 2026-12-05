

const API_LINK_ARTICLES = 'https://6b121f23346a7b14ea74aa78.mockapi.io/api/v1/articles';

let productos = [];

fetch(API_LINK_ARTICLES)
    .then(response => response.json())
    .then(datos => {
        productos = datos;
        mostrarProductos(productos);
    })


function crearCardProducto(producto) {
    return `
        <div class="producto">
            <img src="${producto.image}" alt="${producto.title}">

            <div class="producto-descripcion">
                <h5>${producto.title}</h5>
                <h4>$${producto.price}</h4>
                <h6>$${producto.priceOffer} por transferencia</h6>
            </div>
            <button id="btn-agregar-${producto.id}" class="carrito">
                Agregar al carrito
            </button>

        </div>
    `;
}



function mostrarProductos(productos) {
    const contenedor = document.querySelector('.productos-container');

    contenedor.innerHTML = productos.map(crearCardProducto).join('');

    asignarEventosCarrito(productos);
}



function asignarEventosCarrito(productos) {
    productos.forEach(producto => {
        const boton = document.getElementById(`btn-agregar-${producto.id}`);

        if (boton) {
            boton.addEventListener('click', () => {
                agregarProductoAlCarrito(producto);
            });
        }
    });
}



function agregarProductoAlCarrito(producto) {
    let carrito = JSON.parse(localStorage.getItem('carritoDeCompras')) || [];

    const indiceProducto = carrito.findIndex(
        productoEnCarrito => productoEnCarrito.id === producto.id
    );

    if (indiceProducto !== -1) {
        carrito[indiceProducto].cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            title: producto.title,
            price: producto.price,
            priceOffer: producto.priceOffer,
            image: producto.image,
            cantidad: 1
        });
    }

    localStorage.setItem('carritoDeCompras', JSON.stringify(carrito));
}