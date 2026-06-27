//default parameter
function add(a,b=10){
    console.log(a+b);
    
}
add(10,20)

//resr parameter
const c=[10,20,30,40]
function findMax(){
    return Math.max(...c)
}
console.log(findMax());
