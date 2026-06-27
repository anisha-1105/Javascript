class Product{
    name;
    product;
    price;
    constructor(name,product,price){
        this.name=name;
        this.product=product;
        this.price=price;
    }
    displayDetails(){
    console.log(this.name);
    console.log(this.product);
    console.log(this.price);  
    
}
}
const product= new Product("SONY","TV",1200000)
product.displayDetails();
