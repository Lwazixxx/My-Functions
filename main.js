console.log("these are functions");

function today(){
    console.log(new Date());
}

function randomNumber();{
    return Math.random();

}
 
const randy = randomNumber();
console.log(randy);
console.log(randy * 10);
coanoel.log(Math.round(randy * 10));

function radomGenerator(max){

    
    return Math.round(randomNumber() * max);
}

console.log(randomGenerator(30000));

console.log(radomGenerator("four"));