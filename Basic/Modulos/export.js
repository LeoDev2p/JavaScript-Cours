export function suma (a, b) {
    if (typeof a == "number" && typeof b == "number") {
        return a + b
    } else {
        throw Error ("Solo s epermiten numero")
    }
}

export class Animal {
    constructor (nombre, genero) {
        this.nombre = nombre
        this.genero = genero
    }

    action (){
        return "Haciendo cosas de animales"
    }
}


export const Superuser = "whoamy0608"

export default function Eleccion (lista){
    let elegida = null
    for (let value of lista) {
        if (value == "Oriana") {
            elegida = value
        }
    }

    return elegida
}

