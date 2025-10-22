const inputnombre = document.getElementById("nombre");
const botonBuscar = document.getElementById("botonBuscar");
const peso = document.getElementById("peso");
const imagen = document.getElementById("imagen");
const tipos = document.getElementById("tipos");
const movimientos = document.getElementById("movimientos");
const estadisticas = document.getElementById("estadisticas");
const sonido = document.getElementById("sonido");

async function buscarinfoPokemon(){
    const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/" + inputnombre.value);
    
    const infoPokemon = await  respuesta.json();

        peso.innerText = infoPokemon.weight;
        imagen.src = infoPokemon.sprites.other.home.front_default;
        sonido.src = infoPokemon.cries.latest;
        const nombresDeTipos = infoPokemon.types.map(tipoObj => tipoObj.type.name);           
        const textoTipos = nombresDeTipos.join(', ');        
        tipos.innerText = "Tipos: " + textoTipos;

        movimientos.innerHTML = ''; 

        const nombresDeMovimientos = infoPokemon.moves.map(moveObj => {
            return moveObj.move.name;
        });

        const movesAMostrar = nombresDeMovimientos.slice(0, 10); 

        const listaHTML = movesAMostrar.map(nombre => {
            return `<li>${nombre}</li>`;
        }).join(''); 

        movimientos.innerHTML = listaHTML;

        estadisticas.innerHTML = ''; 

        const listaStatsHTML = infoPokemon.stats.map(statObj => {
            const nombreStat = statObj.stat.name; 
            const valorBase = statObj.base_stat;   
        
            const nombreDisplay = nombreStat.charAt(0).toUpperCase() + nombreStat.slice(1).replace('-', ' ');
            

            return `<li>${nombreDisplay}: ${valorBase}</li>`;
        }).join('');  
        estadisticas.innerHTML = listaStatsHTML;



    }

botonBuscar.addEventListener("click", e => {
    e.preventDefault();
    buscarinfoPokemon();
})