/*
Clase 27 - Maps
Vídeo: https://youtu.be/1glVfFxj8a4?t=10755
*/

// Map

// Declaración

let myMap = new Map()

console.log(myMap)

// Inicialiación

myMap = new Map([
    ["name", "Brais"],
    ["email", "braismoure@mouredev.com"],
    ["age", 37]
])

console.log(myMap)

// Métodos y propiedades

// set: agrea nuevo par o actualiza la informacion existen por clave

myMap.set("alias", "mouredev")
myMap.set("name", "Brais Moure")

console.log(myMap)

// get: Devuelve el valor de la clave

console.log(myMap.get("name"))
console.log(myMap.get("surname"))

// has:  comprueba si el elemento existe en el map true /false

console.log(myMap.has("surname"))
console.log(myMap.has("age"))

// delete: elimina el elemento clave , valor de dicho clave

myMap.delete("email")

console.log(myMap)

// keys, values y entries

console.log(myMap.keys()) // Devuelve las claves
console.log(myMap.values()) // Devulev los valores
console.log(myMap.entries())  // Devuelve clave , valor 

// size : Propiedad devuelve la longitud de datos

console.log(myMap.size)

// clear: Limpia el map

myMap.clear()

console.log(myMap)



