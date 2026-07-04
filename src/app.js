
const palos = [
  { simbolo: "♥", color: "rojo" },
  { simbolo: "♦", color: "rojo" },
  { simbolo: "♠", color: "negro" },
  { simbolo: "♣", color: "negro" }
];


const valores = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

function generarCarta() {
 
  const palo = palos[Math.floor(Math.random() * palos.length)];
  const valor = valores[Math.floor(Math.random() * valores.length)];

  
  const valorEl = document.getElementById("valor");
  const paloArribaEl = document.getElementById("palo-arriba");
  const paloAbajoEl = document.getElementById("palo-abajo");

 
  valorEl.textContent = valor;
  paloArribaEl.textContent = palo.simbolo;
  paloAbajoEl.textContent = palo.simbolo;

  
  valorEl.className = "valor " + palo.color;
  paloArribaEl.className = "palo palo-arriba " + palo.color;
  paloAbajoEl.className = "palo palo-abajo " + palo.color;
}


generarCarta();


document.getElementById("btn-generar").addEventListener("click", generarCarta);