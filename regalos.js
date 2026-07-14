const regalos = [
    {
        nombre: "Paquete de viaje a Punta Cana",
        imagen: "regalos/regalo01-punta_cana.png",
        precio: "S/ 8,500",
        link: "https://latamtravel-peru.despegar.com.pe/trip/accommodations/results/PRb6faf1a0cf6d4c2580990030038590d129733163?searchParams=RkgvQ0lUXzQwODgvQ0lUXzU5NjMvMjAyNi0wOS0wNS8yMDI2LTA5LTExL0NJVF81OTYzLzIwMjYtMDktMDUvMjAyNi0wOS0xMS8yfEgwOkgsRjE6RixYUzpYUw%3D%3D&flow=FH&tripItem=H0&stepNum=0&from=recommendation&from=recommendation&deviceType=DESKTOP&rs=SUCCESS&priceDate=1783989546590&typeCodePackage=PUJ&searchId=6b9558fe-a4b6-409f-ab0b-bc4ddbbebc76&package_id=7077ae18082b8ad1fca47832c8b6f54539fd17e196643dbba000d7c770950a84&clickedPrice=PEN_3089&hotelid=4513328&tp=eyJJbnMiOjE3ODM5ODk4MDc2NTYsIklyIjoxMjI3NX0%3D"
    },
    {
        nombre: "GLADIATOR - 4X4 Off-Road",
        imagen: "regalos/regalo02-gladiator.png",
        precio: "S/ 101,200",
        link: "https://www.jeep.com/pe/cotizar.html?modelo=gladiator"
    },
    {
        nombre: "Entradas para el final del mundial 2026",
        imagen: "regalos/regalo03-finalmundial.png",
        precio: "S/ 161,000",
        link: "https://checkout.viagogo.com/pe/secure/buy/checkout?ID=b960fd6f-620b-4e15-8470-a753cf835d51%7c13341142774%7c2%7c0"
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
            class="btn-producto"
            href="${regalo.link}" 
            target="_blank">
            🛒 Ver producto
            </a>

            <a 
                class="btn"
                href="https://wa.me/51935490125?text=${mensaje}"
                target="_blank">
                🎁 Yo compraré este regalo
            </a>

        </div>
    `;
});