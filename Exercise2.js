function sum(num){

    let totalSum = 0;

    if(typeof num === "number" && num % 1 === 0 ){ 
        for (let i = 0; i <= num; i++) {
            totalSum += i;
        }
        console.log("Total: " + totalSum);
    } 
    else {
        console.log("The value passed is not an integer number");
    }
}
sum(5)


function factorial(number){
        let totalSum = 1;
        

        for (let i = 1; i <= number; i++) {
            totalSum *= i;
        }
        console.log("Total: " + totalSum);
}
factorial(4)


function funkyMath () {

    if (arguments.length === 2){

       let sub =  arguments[1] - arguments[0]

       console.log("Subtract: " + sub)

    }else if(arguments.length === 3){

        let add = arguments[0] + arguments[1] + arguments[2]

        console.log("Add: " + add)

    }else if(arguments.length === 4){
        let first = arguments[0] + arguments[1]
        let second = arguments[2] + arguments[3]
        let divide = first / second
        console.log("Divided: " + divide)
    }
    
}
funkyMath(5,10)
funkyMath (1,2,3)
funkyMath(8,2,3,5)


function removeOdd(){
   let allnumbers = [1, 2 , 33, 45, 6,44]
   let odd = []
   for (let i = 0;  i < allnumbers.length; i++ ){
        if (allnumbers[i] % 2 != 0){
            odd.push(allnumbers[i]);    
        }
    }
    console.log("Odd: " + odd)
}
removeOdd()


const me = {
  firstName: "Kamvalethu",
  lastName: "Mgolozeli",
  age: 24,
  favourite_colour: "Brown",
  dream_car : "Porche" , 
}
me.favourite_food = "Pizza"
delete me.age

console.log(me)