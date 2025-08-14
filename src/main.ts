// Datos
const totalCena = 120; // Total del ticket
const bebidas = 18;     // Valor de las bebidas incluidas
const amigos = 6;       // Número de amigos

// Cálculos
const costoSinBebidas = totalCena - bebidas; // Lo que se divide entre los amigos
const pagoPorAmigo = costoSinBebidas / amigos; // Pago equitativo por amigo
const tuPago = bebidas; // Tú pagas solo las bebidas

// Resultados
console.log(`Cada amigo debe pagar: ${pagoPorAmigo.toFixed(2)} €`);
console.log(`Tú pagas solo las bebidas: ${tuPago.toFixed(2)} €`);
