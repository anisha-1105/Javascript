function orderHistory(status){
    return new Promise((resolve,reject)=>{
        if(status){
            resolve([
                {
                    orderId:1,
                    product:"AC",
                    amount:39000
                },
                {
                    orderId:2,
                    product:"TV",
                    amount:400000
                }
            ])
        }else{
            reject("Error occurred")
        }
    });
}

async function showHistory(){
    try{
        console.log("Customer order history");
        const data= await orderHistory(true);
        console.log(data);
        
    }
    catch(error){
        console.log(error);
        
    }
}
showHistory();