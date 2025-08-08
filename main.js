
/*Ejercicio 6: Simulador de parqueadero

Contexto:
En un parqueadero se cobra una tarifa fija por hora de $1.500. Si el vehículo está más de 5 horas, se aplica un descuento del 10% sobre el total.
Requisitos:
•	Solicitar cuántas horas estuvo el vehículo.
•	Calcular el valor total (con o sin descuento).
•	Usar mínimo 2 funciones para dividir la lógica.
•	Usar condicionales para aplicar el descuento.
•	Mostrar el valor final a pagar.
*/

const precioHora = 1500;
let horas = prompt("Ingresa las horas que estuvo el vehiculo en el parqueadero");

function valorConDescuento (){
    let valorACobrar = (horas * precioHora) * 0.90;
    console.log("El valor a pagar es: ");
    console.log("Valor sin descuento: " + (horas * precioHora));
    console.log("descuento: " + (horas * precioHora) * 0.10);
    console.log("Total: " + valorACobrar);
}

function valorSinDescuento() {
    let valorACobrar = horas * precioHora;
    console.log("El valor a pagar es: ");
    console.log("Valor sin descuento: " + (horas * precioHora));
    console.log("descuento: " + 0);
    console.log("Total: " + valorACobrar);
}


if (horas >= 5) {
    valorConDescuento();
} else {
    valorSinDescuento();
}

/*Ejercicio 8: Validador de par o impar

Contexto:
Crea un programa que reciba un número entero y le diga al usuario si es par o impar.
Requisitos:
•	Usar una función flecha para validar si el número es par.
•	Mostrar el resultado con console.log.
•	Incluir una función para solicitar el número al usuario.
•	Solo usar variables simples y condicionales.*/

function pedirNumero() {
    let numero;
    do {
        numero = Number(prompt("Bienvenido, ingresa un número entero para validar si es par o impar"));

        if (isNaN(numero)) {
            console.log("❌ Eso no es un número válido.");
        } else if (!Number.isInteger(numero)) {
            console.log("❌ El número debe ser entero.");
        }
    } while (isNaN(numero) || !Number.isInteger(numero));
    
    return numero;
}

let validarPar = (num) => {
    if (num % 2 === 0) {
        console.log(num + " es un número par");
    } else {
        console.log(num + " es un número impar");
    }
};

validarPar(pedirNumero());

/*Ejercicio 10: Simulador de notas con recuperación

Contexto:
Un estudiante presenta una evaluación. Si saca menos de 3.0, tiene derecho a una recuperación. Si en la recuperación saca más de 3.0, aprueba. Si no, reprueba.

Requisitos:
Usar dos funciones: una para capturar las notas, otra para evaluar el resultado.
Usar condicionales anidados para evaluar recuperación.
Mostrar mensaje final según el resultado.*/


function capturarNota(mensaje) {
    let nota;
    do {
        nota = Number(prompt(mensaje));
    } while (isNaN(nota) || nota < 0 || nota > 5);

    return nota;
}

function evaluarResultado() {
    let nota = capturarNota("Ingresa la nota de tu evaluación (0 a 5):");

    if (nota < 3.0) {
        console.log("❌ Reprobado. Tienes derecho a recuperación.");
        
        let notaRecuperacion = capturarNota("Ingresa la nota de recuperación (0 a 5):");

        if (notaRecuperacion > 3.0) {
            console.log("✅ Aprobado en recuperación.");
        } else {
            console.log("❌ Reprobado en recuperación.");
        }

    } else {
        console.log("✅ Aprobado.");
    }
}

evaluarResultado();

