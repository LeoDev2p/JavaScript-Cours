/*
Clase 25 - Arrays
Vídeo: https://youtu.be/1glVfFxj8a4?t=8741
*/

// Array

// Declaración

let myArray = []
let myArray2 = new Array()

console.log(myArray)
console.log(myArray2)

// Inicialización

myArray = [3]
myArray2 = new Array(3)

console.log(myArray)
console.log(myArray2)

myArray = [1, 2, 3, 4]
myArray2 = new Array(1, 2, 3, 4)

console.log(myArray)
console.log(myArray2)

myArray = ["Brais", "Moure", "mouredev", 37, true]
myArray2 = new Array("Brais", "Moure", "mouredev", 37, true)

console.log(myArray)
console.log(myArray2)

myArray2 = new Array(3)
myArray2[2] = "Brais"
// myArray2[0] = "Moure"
myArray2[1] = "mouredev"
myArray2[4] = "mouredev"

console.log(myArray2)

myArray = []
myArray[2] = "Brais"
// myArray[0] = "Moure"
myArray[1] = "mouredev"

console.log(myArray)

// Métodos comunes

myArray = []

// push y pop

myArray.push("Brais") // Agrega elemento al ultimo del array
myArray.push("Moure")
myArray.push("mouredev")
myArray.push(37)

console.log(myArray)

console.log(myArray.pop()) // Elimina el último y lo devuelve
myArray.pop()

console.log(myArray)

// shift y unshift

console.log(myArray.shift()) // elimina el primer elemnto del array
console.log(myArray)

myArray.unshift("Brais", "mouredev") // Agrega elementos al inicio del array
console.log(myArray)

// length

console.log(myArray.length)

// clear

myArray = []
myArray.length = 0 // alternativa no recomendable
console.log(myArray)

// slice

myArray = ["Brais", "Moure", "mouredev", 37, true]

let myNewArray = myArray.slice(1, 3)

console.log(myArray)
console.log(myNewArray)

// splice / toSplcied: elimina elementos del rango y agrega el 3er parametro en la lsita   OJO: el toSpliced: devulve una copia

myArray = ["Brais", "Moure", "mouredev", 37, true]

myArray.splice(1, 2, "Nueva entrada")
console.log(myArray)
myArray.toSpliced (1, 2, "Otra entrada")
console.log(myArray)

// Indexof : devuelve la posicion del elemento
myArray = ["Brais", "Moure", "mouredev", 37, true]

console.log (myArray.indexOf ("Moure"))

//sort ((a, b) => a - b): sin parametro orden strin, con parametros ordena numeros
// toSorted ((a, b) => a - b) : sin parametro ordena string, con parametro ordena numeros ""  devuelve una copia""

let Nuevo = [4, 3, 6, 8, 45, 89, 12, 4, 67, 9, 0]
console.log (Nuevo.sort ((a, b) => a - b))
console.log (Nuevo.toSorted ((a, b) => a - b))

// reverse / toReversed : solo invierten el roden,    OJO: el toReverse devule una copia