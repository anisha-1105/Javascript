const employee=[
    {name:"tom",salary:7500},
    {name:"raj", salary:34000},
    {name:"harry",salary:8678},
    {name:"ram",salary:134790}
];
const filtersalary= employee.filter((employee)=>{
    return employee.salary > 7500;
})
console.log(filtersalary);
