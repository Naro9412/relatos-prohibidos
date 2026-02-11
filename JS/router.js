function router() {
    const app = document.getElementById("app");
    let route = location.hash.replace("#/", "");

    if (!route) route = "inicio";

    // RELATO INDIVIDUAL
    if (route.startsWith("relato/")) {
        const id = route.split("/")[1];

        // contador visitas
        const key = "views_" + id;
        let viewsCount = localStorage.getItem(key) || 0;
        viewsCount++;
        localStorage.setItem(key, viewsCount);

        app.innerHTML = views.relato(id);
        window.scrollTo(0,0);
        return;
    }

    // CATEGORIA
    if (route.startsWith("categoria/")) {
        const cat = decodeURIComponent(route.split("/")[1]);
        app.innerHTML = views.categoria(cat);
        window.scrollTo(0,0);
        return;
    }

    // RUTAS NORMALES
    if (views[route]) {
        app.innerHTML = views[route]();
    } else {
        app.innerHTML = views.inicio();
    }

    window.scrollTo(0,0);
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);
