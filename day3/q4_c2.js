//promise
function payment(status){
    return new Promise((resolve,reject)=>{
        if (status) {
           resolve("payment successful") 
        } else {
            reject("error occured..")
            
        }
    })
}

// async await
async function test(){
    try {
        const data=await payment(true)
        if (data) {
         console.log(data);
           
        }
    } catch (error) {
       console.log(error);
        
    }
}
test()