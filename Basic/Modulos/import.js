import { Animal, suma, Superuser } from "./export.js"
import selector from "./export.js"

console.log (suma (2, 5))
let animal = new Animal ("Firulais", "Macho")
console.log (animal.action ())

console.log (Superuser)


let lista = ["Oriana", "Abigail", "carol", "Kristhel"]

console.log (selector (lista))