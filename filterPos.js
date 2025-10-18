function filterPositive(numbers){
    return numbers.filter(value => value > 0)
}
let posNum = [1, -2, 3, -4, 5]
let res = filterPositive(posNum)

console.log(res);

