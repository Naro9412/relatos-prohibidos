const views = {

inicio: () => {

const recientes = [...relatos]
.sort((a,b)=>b.id-a.id)
.slice(0,4);

return `
<section class="relatos">

<h2>Relatos recientes</h2>

${recientes.map(r=>{
const v = localStorage.getItem("views_"+r.id) || 0;
return `
<article class="relato">
<h2>${r.titulo}</h2>
<p class="autor">por ${r.autor}</p>
<p class="preview">${r.preview}</p>
<span class="views">👁 ${v} lecturas</span>
<a href="#/relato/${r.id}" class="leer-mas">Leer más</a>
</article>
`;
}).join("")}

</section>
`;
},

relatos: () => `
<section class="relatos">

<h2>Todos los relatos</h2>

<div class="buscador-box">
<input 
type="text" 
placeholder="🔎 Buscar relato..." 
class="buscador"
oninput="buscarRelatos(this.value)"
>
</div>

<div id="lista-relatos">

${relatos.map(r=>{
const v = localStorage.getItem("views_"+r.id) || 0;
return `
<article class="relato">
<h2>${r.titulo}</h2>
<p class="autor">por ${r.autor}</p>
<p class="preview">${r.preview}</p>
<span class="views">👁 ${v} lecturas</span>
<a href="#/relato/${r.id}">Leer más</a>
</article>
`;
}).join("")}

</div>

</section>
`,

categorias: () => {
    // 1. Extraemos categorías, quitamos nulos y duplicados
    const categoriasUnicas = [...new Set(relatos.map(r => r.categoria))].filter(c => c);

    return `
    <section>
        <h2 style="text-align:center; margin-top:20px;">Explorar por Género</h2>
        <div class="categorias">
            ${categoriasUnicas.map(cat => `
                <a href="#/categoria/${cat}" class="categoria">${cat}</a>
            `).join("")}
        </div>
    </section>
    `;
},

categoria: (nombre) => {

const filtrados = relatos.filter(r => r.categoria === nombre);

if (!filtrados.length) {
return `<p style="text-align:center;margin-top:40px">No hay relatos en esta categoría 😢</p>`;
}

return `
<section class="relatos">

<h2>Categoría: ${nombre}</h2>

${filtrados.map(r=>{
const v = localStorage.getItem("views_"+r.id) || 0;
return `
<article class="relato">
<h2>${r.titulo}</h2>
<p class="autor">por ${r.autor}</p>
<p class="preview">${r.preview}</p>
<span class="views">👁 ${v} lecturas</span>
<a href="#/relato/${r.id}">Leer más</a>
</article>
`;
}).join("")}

</section>
`;
},

colecciones: () => `
<section>
<h2>Colecciones exclusivas</h2>
<p>Series intensas para lectores exigentes.</p>
<a class="cta" href="#/acceso">Acceso exclusivo 🔥</a>
</section>
`,

acceso: () => `
<section class="acceso">
<h2>Contenido exclusivo</h2>
<p>Las versiones completas están disponibles fuera.</p>
<a class="cta-of" href="https://tulink-aqui.com" target="_blank">
Acceder 🔥
</a>
</section>
`,

relato: (id) => {
const r = relatos.find(x => x.id == id);
if (!r) return `<p>Relato no encontrado</p>`;

const v = localStorage.getItem("views_"+r.id) || 0;

return `
<article class="relato-full">

<h2>${r.titulo}</h2>
<p class="autor">por ${r.autor}</p>
<span class="views">👁 ${v} lecturas</span>

<p>${r.contenido}</p>

<div class="cta">
<p>Este relato continúa…</p>
<a href="#/acceso">Leer completo 🔥</a>
</div>

</article>
`;
}

};


// ================= BUSCADOR =================
function buscarRelatos(texto){

texto = texto.toLowerCase();

const cont = document.getElementById("lista-relatos");

const filtrados = relatos.filter(r =>
r.titulo.toLowerCase().includes(texto) ||
r.preview.toLowerCase().includes(texto) ||
r.autor.toLowerCase().includes(texto)
);

if(!filtrados.length){
cont.innerHTML = `
<p style="text-align:center;margin-top:40px;font-size:1.1rem;opacity:.7">
No se encontraron relatos 😢
</p>`;
return;
}

cont.innerHTML = filtrados.map(r=>{
const v = localStorage.getItem("views_"+r.id) || 0;
return `
<article class="relato">
<h2>${r.titulo}</h2>
<p class="autor">por ${r.autor}</p>
<p class="preview">${r.preview}</p>
<span class="views">👁 ${v} lecturas</span>
<a href="#/relato/${r.id}">Leer más</a>
</article>
`;
}).join("");

}