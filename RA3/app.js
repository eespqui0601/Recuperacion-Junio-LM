const opciones = ["Piedra", "Papel", "Tijera"];
let historial = [];
let estadisticas = {
    total: 0,
    victorias: 0,
    derrotas: 0,
    empates: 0
};

const btnPiedra = document.querySelector("#btnPiedra");
const btnPapel = document.querySelector("#btnPapel");
const btnTijera = document.querySelector("#btnTijera");
const btnReiniciar = document.querySelector("#btnReiniciar");

const eleccionJugador = "";
const eleccionMaquina = "";
const resultadoRonda = "";

const listaHistorial = document.querySelector("#listHistorial")

function iniciarJuego() {
    btnPiedra.addEventListener("click", function(event){
        eleccionJugador = opciones[1];
        jugar(eleccionJugador);
    });
    btnPapel.addEventListener("click", function(event){
        eleccionJugador = opciones[2];
        jugar(eleccionJugador);
    });
    btnTijera.addEventListener("click", function(event){
        eleccionJugador = opciones[3];
        jugar(eleccionJugador);
    });
}

function jugar(opcionJugador) {
    generarOpcionMaquina();
    calcularResultado(opcionJugador, eleccionMaquina);
    actualizarEstadisticas(resultadoRonda);
    guardarDatos();
    actualizarPantalla();
}

function generarOpcionMaquina() {
    let numAleatorio = Math.floor(Math.random * 1);

    if (numAleatorio === 1) {
        eleccionMaquina = opciones[1];
    }
    if (numAleatorio === 2) {
        eleccionMaquina = opciones[2];
    }
    if (numAleatorio === 3) {
        eleccionMaquina = opciones[3];
    }
}

function calcularResultado(jugador, maquina) {
    if (jugador === maquina) {
        resultadoRonda = "Empate";
    }
    if ((jugador === opciones[2] && maquina === opciones[1]) || (jugador === opciones[3] && maquina === opciones[2]) || (jugador === opciones[1] && maquina === opciones[3])){
        resultadoRonda = "Victoria";
    }
    if ((jugador === opciones[1] && maquina === opciones[2]) || (jugador === opciones[2] && maquina === opciones[3]) || (jugador === opciones[3] && maquina === opciones[1])){
        resultadoRonda = "Derrota";
    }
}

function actualizarEstadisticas(resultado) {
    estadisticas.total++;
    if (resultado === "Empate") {
        estadisticas.empates++;
    }
    if (resultado === "Victoria") {
        estadisticas.victorias++;
    }
    if (resultado === "Derrota") {
        estadisticas.derrotas++;
    }
}

function mostrarResultado(jugador, maquina, resultado) {
    listaHistorial.textContent = '${jugador}, ${maquina}, ${resultado}';
}

function actualizarPantalla() {
    mostrarResultado(eleccionJugador, eleccionMaquina, resultadoRonda);
}

function guardarDatos() {
    localStorage.setItem("estadisticasTotal", estadisticas.total.JSON.stringify());
    localStorage.setItem("estadisticasEmpate", estadisticas.empates.JSON.stringify());
    localStorage.setItem("estadisticasVictoria", estadisticas.victorias.JSON.stringify());
    localStorage.setItem("estadisticasDerrota", estadisticas.derrotas.JSON.stringify());
    localStorage.setItem("historial", historial.JSON.stringify());
}

function cargarDatos() {
    localStorage.getItem("estadisticasTotal", estadisticas.total.JSON.parse());
    localStorage.getItem("estadisticasEmpate", estadisticas.empates.JSON.parse());
    localStorage.getItem("estadisticasVictoria", estadisticas.victorias.JSON.parse());
    localStorage.getItem("estadisticasDerrota", estadisticas.derrotas.JSON.parse());
    localStorage.getItem("historial", historial.JSON.parse());
}

function reiniciarJuego() {
    localStorage.removeItem("estadisticasTotal");
    localStorage.removeItem("estadisticasEmpate");
    localStorage.removeItem("estadisticasVictoria");
    localStorage.removeItem("estadisticasDerrota");
    localStorage.removeItem("historial");
    eleccionJugador = "";
    eleccionMaquina = "";
    resultadoRonda = "";
    estadisticas.total = 0;
    estadisticas.empates = 0;
    estadisticas.victorias = 0;
    estadisticas.derrotas = 0;
    actualizarPantalla();
}