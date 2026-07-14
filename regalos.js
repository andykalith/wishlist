const regalos = [
    {
        nombre: "Apple Watch Series 10",
        imagen: "https://via.placeholder.com/400",
        precio: "S/ 1,500",
        link: "https://www.apple.com/watch/"
    },
    {
        nombre: "Audífonos Sony WH-1000XM5",
        imagen: "https://via.placeholder.com/400",
        precio: "S/ 1,200",
        link: "https://electronics.sony.com/audio/headphones/headband/p/wh1000xm5-b"
    },
    {
        nombre: "Teclado mecánico",
        imagen: "https://via.placeholder.com/400",
        precio: "S/ 400",
        link: "https://www.amazon.com/"
    }
];

const contenedor = document.getElementById("lista-regalos");

regalos.forEach(regalo => {

    const mensaje = encodeURIComponent(
        `Hola Ibonchi 👋, quiero regalarte: ${regalo.nombre}`
    );

    contenedor.innerHTML += `
        <div class="card">

            <img 
                src="${regalo.imagen}" 
                alt="${regalo.nombre}"
            >

            <h2>${regalo.nombre}</h2>

            <p>${regalo.precio}</p>

            <a 
                href="${regalo.link}" 
                target="_blank">
                🛒 Ver producto
            </a>

            <a 
                class="btn"
                href="https://wa.me/?text=${mensaje}"
                target="_blank">
                🎁 Yo compraré este regalo
            </a>

        </div>
    `;
});