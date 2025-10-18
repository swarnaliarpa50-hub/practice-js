function calculateTotalPrice(products){
    return products.reduce((total, product) => total + (product.price * product.quantity),0)
}

let  calculate = [{price: 10, quantity: 2}, {price: 5, quantity: 5}]
let res = calculateTotalPrice(calculate)
console.log(res);

// let num = [ 10, 20, 30, 40, 50]
// let res = num.reduce((sum, currvalue) => {
//      console.log(res);
// }, 0)