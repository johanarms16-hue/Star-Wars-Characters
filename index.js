const characterListDiv = document.getElementById('character-list');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let listaPersonajes = null;     
let paginaActual = 0;          
const personajesPorPagina = 12; 


let selectedCharacters = [];

const cargarPersonajes = async () => {
    const response = await fetch('https://rawcdn.githack.com/akabab/starwars-api/0.2.1/api/all.json');
    listaPersonajes = await response.json();
    mostrarPagina(paginaActual); 
};

const mostrarPagina = (pagina) => {
    characterListDiv.innerHTML = '';
    
    const inicio = pagina * personajesPorPagina;
    const fin = inicio + personajesPorPagina;
    const personajesPagina = listaPersonajes.slice(inicio, fin);
    
    personajesPagina.forEach((personaje) => {
        const id = personaje.id;
        const yaSeleccionado = selectedCharacters.some(p => p.id === id);
        
        const personajeString = JSON.stringify(personaje).replace(/"/g, '&quot;');

        characterListDiv.innerHTML += `
        <div class="bg-slate-800 border border-slate-700/60 rounded-2xl shadow-lg p-5 flex flex-col justify-between hover:scale-105 hover:shadow-yellow-500/10 transition duration-300">
            <div class="mb-4 flex-1">
                <div class="w-full aspect-[3/4] mb-4 overflow-hidden rounded-xl bg-slate-700 flex items-center justify-center shadow-inner">
                    <img 
                        src="${personaje.image}" 
                        alt="${personaje.name}" 
                        class="w-full h-full object-cover object-top"
                        onerror="this.src='https://via.placeholder.com/300x400'"
                    />
                </div>

                <h2 class="text-xl font-bold text-center text-yellow-300 truncate mb-2 px-1">${personaje.name}</h2>
                
                <div class="text-xs text-slate-400 space-y-1 text-center">
                    <p><span class="font-semibold text-slate-300">Especie:</span> ${personaje.species || 'Desconocida'}</p>
                    <p><span class="font-semibold text-slate-300">Género:</span> ${personaje.gender || 'N/A'}</p>
                    <p><span class="font-semibold text-slate-300">Hogar:</span> ${personaje.homeworld || 'Desconocido'}</p>
                </div>
            </div>

            <button 
                onclick="window.seleccionarParaComparar(${personajeString})"
                class="w-full py-2.5 px-3 text-xs font-bold rounded-xl transition duration-200 mt-auto ${
                    yaSeleccionado 
                    ? 'bg-yellow-500 text-slate-900 shadow-md' 
                    : 'bg-slate-700 hover:bg-yellow-500 hover:text-slate-900 text-slate-200'
                }"
            >
                ${yaSeleccionado ? '✓ Seleccionado' : 'Seleccionar para comparar'}
            </button>
        </div>
        `;
    });
};

window.seleccionarParaComparar = function(characterData) {
    const index = selectedCharacters.findIndex(c => c.id === characterData.id);

    if (index !== -1) {
        selectedCharacters.splice(index, 1);
    } else {
        if (selectedCharacters.length >= 2) {
            alert("Solo puedes comparar un máximo de 2 personajes a la vez.");
            return;
        }
        selectedCharacters.push(characterData);
    }

    renderComparisonTable();
    window.refrescarInterfazPersonajes();
    localStorage.setItem('personajesAComparar', JSON.stringify(selectedCharacters));

    if (selectedCharacters.length === 2) {
        window.location.href = "detalle/index.html";
    }
};


function renderComparisonTable() {
    const tableContainer = document.getElementById("comparison-table-container");
    
    if (selectedCharacters.length < 2) {
        tableContainer.innerHTML = `<p class="text-center text-slate-400 py-4">Selecciona ${2 - selectedCharacters.length} personaje(s) más para ver la comparación.</p>`;
        return;
    }

    const [char1, char2] = selectedCharacters;

    tableContainer.innerHTML = `
        <table class="w-full text-left border-collapse min-w-[500px]">
            <thead>
                <tr class="border-b border-slate-700">
                    <th class="p-3 text-yellow-400 font-bold">Característica</th>
                    <th class="p-3 text-white font-bold">${char1.name}</th>
                    <th class="p-3 text-white font-bold">${char2.name}</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-800 text-slate-300">
                <tr>
                    <td class="p-3 font-semibold text-slate-400">Especie</td>
                    <td class="p-3">${char1.species || 'N/A'}</td>
                    <td class="p-3">${char2.species || 'N/A'}</td>
                </tr>
                <tr>
                    <td class="p-3 font-semibold text-slate-400">Género</td>
                    <td class="p-3">${char1.gender || 'N/A'}</td>
                    <td class="p-3">${char2.gender || 'N/A'}</td>
                </tr>
                <tr>
                    <td class="p-3 font-semibold text-slate-400">Altura (m)</td>
                    <td class="p-3">${char1.height || 'N/A'}</td>
                    <td class="p-3">${char2.height || 'N/A'}</td>
                </tr>
                <tr>
                    <td class="p-3 font-semibold text-slate-400">Año de Nacimiento</td>
                    <td class="p-3">${char1.born || 'N/A'}</td>
                    <td class="p-3">${char2.born || 'N/A'}</td>
                </tr>
                <tr>
                    <td class="p-3 font-semibold text-slate-400">Color de Ojos</td>
                    <td class="p-3">${char1.eyeColor || 'N/A'}</td>
                    <td class="p-3">${char2.eyeColor || 'N/A'}</td>
                </tr>
            </tbody>
        </table>
    `;
}

document.getElementById("clear-comparison-btn").addEventListener("click", () => {
    selectedCharacters = [];
    renderComparisonTable();
    window.refrescarInterfazPersonajes(); 
    localStorage.removeItem('personajesAComparar');
});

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

window.refrescarInterfazPersonajes = () => {
    if (listaPersonajes) mostrarPagina(paginaActual);
};

cargarPersonajes();
