function arrayDiff(a, b) {
    for (let i of b) {
        for (let p = 0; p <= a.length; p++) {
            if (a.includes (i)) {
                a.splice (a.indexOf (i), 1)
            }
        }
    } 
    return a
}


let a = [1,2,2]
let b = [2]
console.log (arrayDiff (a, b))


function arrayDiff(a, b) {
    return a.filter(x => !b.includes(x));
}

console.log (arrayDiff (a, b))