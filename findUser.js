function findByUser(users, id){
    return users.find(user => user.id === id);
}

let res = findByUser([{id: 1, name: 'Alice'}, {id: 2, name: 'Bob'}], 2); 
console.log(res);

