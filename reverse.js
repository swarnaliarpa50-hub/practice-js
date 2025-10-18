const arr = [1, 2, 3, 4]
const res =[]

let len = arr.length

for (let i = 0; i < len; i++){
    let element = arr.pop()
    res.push(element)
}

console.log(res);
