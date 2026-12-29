
// Strings (cadenas de texto)

// Concatenación

let myName = "Brais"
let greeting = "Hola"
console.log(greeting +" " + greeting)
console.log(myName, greeting)
console.log(`${myName} ${greeting}`) // igual a f-string de python

// Longitud

console.log(greeting.length)

// Acceso a caracteres

console.log(greeting[0])
console.log(greeting[11])

// Métodos comunes

console.log(greeting.toUpperCase()) // Mayúsculas
console.log(greeting.toLowerCase()) // Minúsculas
console.log(greeting.indexOf("Hola")) // Índice, devuelve -1 si no lo encuentra va de izquierda a derecha
console.log (greeting.lastIndexOf ("!")) // Índice, devuelve -1 si no lo encuentra va de derecha a izquierda
console.log(greeting.includes("Brais")) // Devuleve true si el elemento esta y false si no esta
console.log(greeting.slice(0, 10)) // Devuelve una parte del string  especificado en el rango
console.log (greeting.substring (0, 2)) // Devuelve el strin dentor de ese rango igual "silce"
console.log(greeting.replace("Brais", "MoureDev")) // Reemplazo
console.log (greeting.split ()) // Divide el string en un array (lista); con comillas cerradas divide cada letra, con espacio divide por palabras
console.log (greeting.charAt (2))  // Devuelve el caracter en la posición indicada
console.log (greeting.endsWith ("!")) // Devuelve true si el string termina con el caracter indicado
console.log (greeting.startsWith ("h")) // Devuelve true si el string empieza con el caracter indicado
console.log(greeting.trim()) // elimina espacion a ambos lados
console.log(greeting.trimStart()) // elimina espacio al inicio
console.log(greeting.trimEnd()) // elimina espacio al final

// Template literals (plantillas literales)

// Strings en varias líneas
let message = `Hola, este
es mi
curso de
JavaScript`
console.log(message)

// Interpolación de valores
let email = "braismoure@mouredev.com"
console.log(`Hola, ${myName}! Tu email es ${email}.`)