

const API_LINK_REVIEWS ='https://6b121f23346a7b14ea74aa78.mockapi.io/api/v1/reviews';

let reseñas = [];


fetch(API_LINK_REVIEWS)
    .then(response => response.json())
    .then(datos => {
        reseñas = datos;
        mostrarReseñas(reseñas);
    })


function crearCardReseña(reseña) {
    return `
        <div class="reseña-card">
            <img src="${reseña.avatar}" alt="${reseña.name}" class ="reseña-img">

            <div class="reseña-content">
                <h3 class="reseña-nombre">${reseña.name}</h3>
                <p class="reseña-texto"> ${reseña.review}</p>
            </div>
        </div>
    `;
}



function mostrarReseñas(reseñas) {
    const contenedor = document.querySelector('.reseñas-container');

    contenedor.innerHTML = reseñas.map(crearCardReseña).join('');
}


const nav = document.querySelector("#nav");
const abrir = document.querySelector("#abrir");
const cerrar = document.querySelector("#cerrar");

abrir.addEventListener("click", () => {
    nav.classList.add("visible");
})

cerrar.addEventListener("click", () => {
    nav.classList.remove("visible");
})
