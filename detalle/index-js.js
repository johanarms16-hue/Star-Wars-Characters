const characterDetailDiv = document.getElementById('character-detail');
const comparisonContainer = document.getElementById('selected-comparison-container');

const params = new URLSearchParams(window.location.search);
const id = params.get('id');

const cargarPersonajeDetalle = async () => {
    if (!id) return; 

    try {
        const response = await fetch(`https://rawcdn.githack.com/akabab/starwars-api/0.2.1/api/id/${id}.json`);
        const characterData = await response.json();

        let affiliationsHtml = ``;
        if (characterData.affiliations && characterData.affiliations.length > 0) {
            characterData.affiliations.slice(0, 3).forEach(aff => {
                affiliationsHtml += `<div class="bg-yellow-400 text-slate-900 text-center font-semibold rounded-lg p-1 text-xs truncate shadow-sm">${aff}</div>`;
            });
        } else {
            affiliationsHtml = `<div class="bg-slate-700 text-center rounded-lg p-1 text-xs text-slate-400 col-span-3">Ninguna</div>`;
        }

        if (characterDetailDiv) {
            characterDetailDiv.innerHTML = `
                <div class="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-xl max-w-md mx-auto">
                    <div class="w-full aspect-[3/4] overflow-hidden rounded-xl bg-slate-900 flex items-center justify-center shadow-inner">
                        <img class="w-full h-full object-cover object-top" src="${characterData.image}" alt="${characterData.name}" />
                    </div>
                </div>

                <div class="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-xl max-w-md mx-auto">
                    <div class="grid grid-cols-2 items-center border-b border-slate-700 pb-3">
                        <h1 class="text-2xl font-extrabold text-yellow-300 capitalize tracking-wide">${characterData.name}</h1>
                        <p class="text-slate-500 text-2xl font-mono text-right">#${id}</p>
                    </div>

                    <div class="mt-5 bg-sky-600 p-4 rounded-xl grid grid-cols-2 gap-4 text-center shadow-md">
                        <div class="border-r border-sky-500/50">
                            <p class="text-xs text-sky-100 font-medium uppercase tracking-wider">Altura</p>
                            <p class="text-xl font-bold text-white mt-0.5">${characterData.height || 'N/A'} m</p>
                        </div>
                        <div>
                            <p class="text-xs text-sky-100 font-medium uppercase tracking-wider">Peso</p>
                            <p class="text-xl font-bold text-white mt-0.5">${characterData.mass || 'N/A'} kg</p>
                        </div>
                    </div>

                    <div class="mt-5">
                        <p class="text-sm font-bold text-slate-400 uppercase tracking-wider">Facciones / Afiliaciones:</p>
                        <div class="grid grid-cols-3 mt-2 gap-2">${affiliationsHtml}</div>
                    </div>

                    <div class="mt-5 border-t border-slate-700/60 pt-4">
                        <p class="text-sm font-bold text-slate-400 uppercase tracking-wider">Datos Biológicos:</p>
                        <div class="grid grid-cols-3 mt-3 gap-3">
                            <div class="text-center bg-slate-900/40 p-2 rounded-xl border border-slate-700/30">
                                <p class="text-sm font-bold text-red-400 capitalize truncate">${characterData.species || 'Desconocida'}</p>
                            </div>
                            <div class="text-center bg-slate-900/40 p-2 rounded-xl border border-slate-700/30">
                                <p class="text-sm font-bold text-red-400 capitalize truncate">${characterData.gender || 'N/A'}</p>
                            </div>
                            <div class="text-center bg-slate-900/40 p-2 rounded-xl border border-slate-700/30">
                                <p class="text-sm font-bold text-red-400 capitalize truncate">${characterData.homeworld || 'N/A'}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-6">
                        <button onclick="window.location.href='../index.html'" class="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-2.5 px-4 rounded-xl text-sm cursor-pointer">
                            ← Volver al Catálogo
                        </button>
                    </div>
                </div>
            `;
        }
    } catch (error) {
        console.error(error);
    }
};

const cargarComparativaPersonajes = () => {
    if (id) return;

    const datosLocales = localStorage.getItem('personajesAComparar');
    const personajesSeleccionados = datosLocales ? JSON.parse(datosLocales) : [];

    if (!comparisonContainer) return;

    if (personajesSeleccionados.length === 0) {
        comparisonContainer.innerHTML = `
            <div class="col-span-full text-center py-8 text-slate-400">
                <p class="text-base mb-3">No has seleccionado personajes en la lista principal.</p>
            </div>
        `;
        return;
    }

    comparisonContainer.innerHTML = "";

   personajesSeleccionados.forEach(personaje => {
    comparisonContainer.innerHTML += `
    <div class="bg-slate-800 border border-slate-700/60 rounded-2xl shadow-xl p-5 flex flex-col items-center hover:scale-105 transition duration-300 w-full">
        
        <div class="w-full max-w-[240px] aspect-[3/4] mb-4 overflow-hidden rounded-xl bg-slate-700 flex items-center justify-center shadow-inner">
            <img 
                src="${personaje.image}" 
                alt="${personaje.name}" 
                class="w-full h-full object-cover object-top"
                onerror="this.src='https://via.placeholder.com/300x400'"
            />
        </div>

        <h2 class="text-xl font-bold text-center text-yellow-300 mb-4 px-1">${personaje.name}</h2>
        
        <div class="w-full text-xs text-slate-300 space-y-2 bg-slate-950/40 p-4 rounded-xl border border-slate-700/30">
            <p class="flex justify-between border-b border-slate-800 pb-1">
                <span class="font-semibold text-slate-400">Especie:</span> 
                <span class="text-slate-200">${personaje.species || 'Desconocida'}</span>
            </p>
            <p class="flex justify-between border-b border-slate-800 pb-1">
                <span class="font-semibold text-slate-400">Género:</span> 
                <span class="text-slate-200">${personaje.gender || 'N/A'}</span>
            </p>
            <p class="flex justify-between border-b border-slate-800 pb-1">
                <span class="font-semibold text-slate-400">Altura:</span> 
                <span class="text-slate-200">${personaje.height || 'N/A'} m</span>
            </p>
            <p class="flex justify-between border-b border-slate-800 pb-1">
                <span class="font-semibold text-slate-400">Año Nacimiento:</span> 
                <span class="text-slate-200">${personaje.born || 'N/A'}</span>
            </p>
            <p class="flex justify-between pb-0.5">
                <span class="font-semibold text-slate-400">Color de Ojos:</span> 
                <span class="text-slate-200">${personaje.eyeColor || 'N/A'}</span>
            </p>
        </div>
    </div>
    `;
});
};

const volverBtn = document.querySelector('button[class*="bg-slate-700"]') || document.querySelector('button');
if (volverBtn && !id) {
    volverBtn.addEventListener("click", () => {
        window.location.href = "../index.html";
    });
}

const limpiarBtn = document.getElementById("clear-comparison-btn") || document.querySelector('.bg-red-500') || document.querySelector('button[class*="bg-red-500"]');
if (limpiarBtn) {
    limpiarBtn.addEventListener("click", () => {
        localStorage.removeItem('personajesAComparar');
        window.location.href = "../index.html"; // Regresa limpio al catálogo
    });
}

if (id) {
    cargarPersonajeDetalle();
} else {
    cargarComparativaPersonajes();
}