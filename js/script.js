
let chistes = [];
function cargarChistes() {
    const datos = localStorage.getItem("chistes");
    if (datos === null) {
        chistes = [];
    } else {
        chistes = JSON.parse(datos);
    }
}
cargarChistes();
renderLista();
console.log(chistes)

function renderLista() {
    const lista = document.getElementById("jokeList");
    lista.innerHTML = "";
    chistes.forEach(function (chiste) {
        const li = document.createElement("li");

        
        li.textContent = chiste;
        lista.appendChild(li)
    });
}
const boton = document.getElementById("fetchJoke");

boton.addEventListener("click",async function(){
    const nuevoChiste = await obtenerChisteAPI();
    chistes.push(nuevoChiste);
    localStorage.setItem("chistes", JSON.stringify(chistes));
    renderLista();


});

async function obtenerChisteAPI() {
    const respuesta = await fetch("https://api.chucknorris.io/jokes/random");
    const datos = await respuesta.json();
    return datos.value;
}