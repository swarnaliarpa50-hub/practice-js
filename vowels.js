function countVowels(str){
    let vowels = ("AEIOUaeiou")
    let count = 0
    for(i = 0; i < str.length; i++){
       if(vowels.includes(str[i])){
        count++
       }
    }
    return count
}
console.log(countVowels("Hello World"));