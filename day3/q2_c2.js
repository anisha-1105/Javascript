class Emp{
    name;
    id;
    salary;
    constructor(name,id,salary){
        this.name=name;
        this.id=id;
        this.salary=salary;
    }
    displayInfo(){
    console.log(this.id);
    console.log(this.name);
    console.log(this.salary);  
    
}
}
const a= new Emp("tom",10,123456)
a.displayInfo();
