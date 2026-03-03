// Esta función se ejecuta cuando haces click en el botón 'buscar'
async function buscar() {
    // 1. Obtener lo que el usuario escribió
    const inputPokemon = document.getElementById('pokemon');
    const nombreOId = inputPokemon.value.toLowerCase().trim(); // Convertir a minúsculas y quitar espacios

    // Si no escribieron nada, no hacer nada
    if (nombreOId === "") return;

    // 2. Construir la URL de la API
    const url = `https://pokeapi.co/api/v2/pokemon/${nombreOId}`;

    try {
        // 3. Hacer la petición a la API y esperar respuesta
        const respuesta = await fetch(url);

        // Si la API no encuentra el pokemon (error 404), lanzar error
        if (!respuesta.ok) {
            throw new Error('Pokémon no encontrado');
        }

        // 4. Convertir la respuesta a formato JSON (datos usables)
        const datos = await respuesta.json();

        // 5. Rellenar los elementos HTML con los datos obtenidos
        // (Basado en los IDs que creamos en el index.html)
        document.getElementById('image').src = datos.sprites.front_default; // Imagen frontal por defecto
        document.getElementById('parameterValue0').innerText = datos.name; // Nombre
        document.getElementById('parameterValue1').innerText = datos.id;   // ID
        document.getElementById('parameterValue2').innerText = datos.base_experience; // Experiencia
        document.getElementById('parameterValue3').innerText = datos.height; // Altura

        // 6. Hacer visible la tabla de resultados
        document.getElementById('poke-table').style.display = 'block';

    } catch (error) {
        // Si hay un error (ej. pokemon no existe), avisar al usuario
        alert("¡Ese Pokémon no existe o hubo un error de conexión!");
        // Ocultar la tabla por si acaso
        document.getElementById('poke-table').style.display = 'none';
    }
}