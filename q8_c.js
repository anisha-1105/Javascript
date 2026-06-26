const order=[
    {product:"soap",price:300},
    {product:"rice",price:3000},
    {product:"wheat",price:3500},
]
const totalsales= order.reduce((total,order)=>
    total=total+order.price,0
);
console.log(totalsales);
