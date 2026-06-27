function product(status){
    return new Promise ((resolve,reject)=>{
        if (status){
            resolve({
              name:"Fridge",
              price: 545000,
              availability: "In Stock"
            });
        } else {
            reject("product not found..")
        }
    })
}
product(true).then((r)=>{
    console.log(r);
})
    .catch((err)=>{
        console.log(err);
    
})