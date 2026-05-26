const characterListDiv = document.getElementById('character-list');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let listaPersonajes = null;     
let paginaActual = 0;         
const personajesPorPagina = 12; 

const cargarPersonajes = async () => {
    
    const response = await fetch('https://swapi.info/api/people');
    listaPersonajes = await response.json();
    console.log('PersonajesData', listaPersonajes);
    mostrarPagina(paginaActual);
};

const mostrarPagina = (pagina) => {
    characterListDiv.innerHTML = '';
    
    const inicio = pagina * personajesPorPagina;
    const fin = inicio + personajesPorPagina;
    
    const personajesPagina = listaPersonajes.slice(inicio, fin);
    
    personajesPagina.forEach((personaje) => {
    
        const splitsId = personaje.url.split('/');
        const id = splitsId[splitsId.length - 2];
        
        characterListDiv.innerHTML += `
        <div class="bg-slate-800 border border-slate-700/60 rounded-2xl shadow-lg p-5 hover:scale-105 hover:shadow-yellow-500/10 transition duration-300 cursor-pointer">
            <div class="w-20 h-20 mx-auto bg-slate-700 rounded-full flex items-center justify-center mb-4 text-yellow-300 text-3xl font-bold">
                ${personaje.name.charAt(0)}                
            </div>
            <h2 class="text-xl font-bold text-center text-yellow-300 truncate mb-2">${personaje.name}</h2>
            <div class="text-xs text-slate-400 space-y-1 text-center">
                <p><span class="font-semibold text-slate-300">Nacimiento:</span> ${personaje.birth_year}</p>
                <p><span class="font-semibold text-slate-300">Género:</span> ${personaje.gender}</p>
                <p><span class="font-semibold text-slate-300">Altura:</span> ${personaje.height} cm</p>
            </div>
        </div>
        `;
    });
};

prevBtn.addEventListener('click', () => {
    if (paginaActual > 0) {
        paginaActual--;
        mostrarPagina(paginaActual);
    }
});

nextBtn.addEventListener('click', () => {
    if ((paginaActual + 1) * personajesPorPagina < listaPersonajes.length) {
        paginaActual++;
        mostrarPagina(paginaActual);
    }
});

cargarPersonajes();



