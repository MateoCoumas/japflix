document.addEventListener("DOMContentLoaded", function () {
    const url = "https://japceibal.github.io/japflix_api/movies-data.json";
    let peliculas = [];

    const input = document.getElementById("inputBuscar");
    const boton = document.getElementById("btnBuscar");
    const lista = document.getElementById("lista");

    const offcanvasHTML = `
        <div class="offcanvas offcanvas-top" tabindex="-1" id="offcanvasDetalles" aria-labelledby="offcanvasDetallesLabel">
            <div class="offcanvas-header">
                <h2 class="offcanvas-title" id="offcanvasDetallesLabel"></h2>
                <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div class="offcanvas-body text-light bg-dark">
                <p id="detalle-overview"></p>
                <p id="detalle-generos"></p>
                <div class="info-extra mt-3">
                    <button class="btn btn-secondary" id="btnInfoExtra">Ver más detalles</button>
                    <div id="infoExtra" class="info-oculta mt-2">
                        <p><strong>Año:</strong> <span id="detalle-anio"></span></p>
                        <p><strong>Duración:</strong> <span id="detalle-duracion"></span></p>
                        <p><strong>Presupuesto:</strong> <span id="detalle-presupuesto"></span></p>
                        <p><strong>Ganancias:</strong> <span id="detalle-ganancias"></span></p>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", offcanvasHTML);

    const offcanvasElement = document.getElementById("offcanvasDetalles");
    const offcanvasBootstrap = new bootstrap.Offcanvas(offcanvasElement);

    fetch(url)
        .then(response => response.json())
        .then(data => {
            peliculas = data;
        })
        .catch(error => console.error("Error al cargar las películas", error));

    function filtrarPeliculas(texto) {
        texto = texto.toLowerCase();
        return peliculas.filter(pelicula => {
            const titulo = pelicula.title.toLowerCase().includes(texto);
            const tagline = pelicula.tagline.toLowerCase().includes(texto);
            const overview = pelicula.overview.toLowerCase().includes(texto);
            const genero = pelicula.genres.some(g => g.name.toLowerCase().includes(texto));
            return titulo || tagline || overview || genero;
        });
    }

    function generarEstrellas(voto) {
        const estrellasLlenas = Math.round(voto / 2);
        let html = "";
        for (let i = 1; i <= 5; i++) {
            html += `<span class="fa fa-star${i <= estrellasLlenas ? " checked" : ""}"></span>`;
        }
        return html;
    }

    function mostrarDetalles(pelicula) {
        const year = new Date(pelicula.release_date).getFullYear();
        const genres = pelicula.genres.map(g => g.name).join(", ");

        document.getElementById("offcanvasDetallesLabel").textContent = pelicula.title;
        document.getElementById("detalle-overview").textContent = pelicula.overview;
        document.getElementById("detalle-generos").innerHTML = `<strong>Géneros:</strong> ${genres}`;
        document.getElementById("detalle-anio").textContent = year;
        document.getElementById("detalle-duracion").textContent = `${pelicula.runtime} min`;
        document.getElementById("detalle-presupuesto").textContent = `$${pelicula.budget.toLocaleString()}`;
        document.getElementById("detalle-ganancias").textContent = `$${pelicula.revenue.toLocaleString()}`;

        const infoExtra = document.getElementById("infoExtra");
        infoExtra.classList.remove("visible");
        const btnInfoExtra = document.getElementById("btnInfoExtra");
        btnInfoExtra.textContent = "Ver más detalles";

        btnInfoExtra.onclick = () => {
            infoExtra.classList.toggle("visible");
            btnInfoExtra.textContent = infoExtra.classList.contains("visible")
                ? "Ocultar detalles"
                : "Ver más detalles";
        };

        offcanvasBootstrap.show();
    }

    boton.addEventListener("click", function () {
        const texto = input.value.trim();
        const peliculasFiltradas = filtrarPeliculas(texto);
        lista.innerHTML = "";

        peliculasFiltradas.forEach(pelicula => {
            const tarjeta = document.createElement("div");
            tarjeta.classList.add("tarjeta");
            tarjeta.innerHTML = `
                <div>
                    <h3 class="titulos">${pelicula.title}</h3>
                    <p class="tagline">${pelicula.tagline}</p>
                </div>
                <p class="parrafoEstrella">${generarEstrellas(pelicula.vote_average)}</p>
            `;

            tarjeta.addEventListener("click", () => mostrarDetalles(pelicula));

            lista.appendChild(tarjeta);
        });
    });
});
