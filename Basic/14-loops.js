/*
Clase 29 - Bucles
Vídeo: https://youtu.be/1glVfFxj8a4?t=11575
*/

// Loops o bucles

// for (variable; condicion; condicion) clasico mas control

for (let i = 0; i < 5; i++) {
    if (i == 3) {
        continue
    } else if (i == 4) {
        break
    }
    console.log(`Hola ${i}`)
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8]

for (let i = 0; i < numbers.length; i++) {
    console.log(`Elemento: ${numbers[i]}`)
}

// for of -> para algo iterable / for in -> mas para objeto y array
let array = [3,4,5,6,7,2]
let set = new Set (["Pera", "manzana", 1, 3, 5, 7])
let map = new Map ([["Name", "Isaias"], ["User", "Kriptom"]])

const myString = "¡Hola, JavaScript!"

for (let valor of lista) {
    console.log ("valor", valor)
}

for (let value of set) {
    console.log (value)
}

for (let value of map.keys ()) {
    console.log (map.get (value))
}

for (let [key, value] of map) {
    console.log (key, value)
}

// forEach

let arrayi = [3,4,5,6,7,2]
let seti = new Set (["Pera", "manzana", 1, 3, 5, 7])
let mapi = new Map ([["Name", "Isaias"], ["User", "Kriptom"]])

arrayi.forEach ((valor, indice) => {
    console.log (indice, valor)
})

seti.forEach ((valor) => {
    console.log (valor)
})

mapi.forEach ((value, key) => {
    console.log (key, value)
})

for (let value of myString) {
    console.log(value)
}

// while

let i = 0
while (i < 5) {
    console.log(`Hola ${i}`)
    i++
}

// Bucle infinito
// while(true) {
// }

// do while

i = 6
do {
    console.log(`Hola ${i}`)
    i++
} while (i < 5)


// break y continue

for (let i = 0; i < 10; i++) {
    if (i == 5) {
        continue
    } else if (i == 7) {
        break
    }
    console.log(`Hola ${i}`)
}