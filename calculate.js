function  calculateGrade(score){
    if(score >= 90 && score <= 100){
        console.log("Your result is " + "A");
    }else if(score >= 80 && score <= 89){
        console.log("Your result is " + "B");
    }else if(score >= 70 && score <= 79){
        console.log("Your result is " + "C");
    }else if(score >= 60 && score <= 69){
        console.log("Your result is " + "D");
    }else{
        console.log("You're fail");
    }
}
calculateGrade(95)
calculateGrade(45)
calculateGrade(80)
calculateGrade(68)
calculateGrade(75)