const employees = [
    { id: 1, name: "John", position: "Manager", salary: 60000, hired: true },
    { id: 2, name: "Sarah", position: "Developer", salary: 50000, hired: true },
    { id: 3, name: "Tom", position: "Designer", salary: 45000, hired: false },
    { id: 4, name: "Anna", position: "Tester", salary: 40000, hired: true },
    { id: 5, name: "Jack", position: "Developer", salary: 55000, hired: false }
];
// Questions:

// 1.Print all employee positions.
console.log("----------All employees position----------------");

employees.forEach(emp=>console.log(emp.position));

// 2.Find the name of the employee with the highest salary.
console.log("-------------highest salary-----------------");
employees.sort((a,b)=>b-a).forEach((emp)=>emp.name)
// 3.List all employees who are not hired.
console.log("------------Not hired employees-----------");
employees.filter(emp=>emp.hired==false).forEach(emp=>console.log(emp.name));


// 4.Write a function to add a new employee to the list.
console.log("-------------New employee------------");
function addnew(id,name,position,salary,hired){
    employees.push({id:id,name:name,position:position,salary:salary,hired:hired})
}
addnew(6,"Sanha","Developer",70000,true)
console.log(employees);
// 5.Write a function to remove an employee by their ID.
console.log("-----------Remove employee------------");
function remp(id){
    let i=employees.findIndex(emp=>emp.id==id)
    employees.splice(i,1)
}
remp(5)
console.log(employees);

// 6.Create a function to update an employee’s salary.
console.log("-----------------update employees salary------------");
function update(id,salary){
    let emp=employees.find(emp=>emp.id==id)
    if(emp){
        emp.hired=salary
    }
}
update(3,50000)
console.log(employees);
// 7.List all employees with the position "Developer".
console.log("------------employees with position developer----------------");
employees.filter(emp=>emp.position=="Developer").forEach(emp=>console.log(emp.name));

// 8.Calculate the total salary of all hired employees.
console.log("------------salary of all hired employees---------------");


// 3. Find the sum of first N natural numbers using recursion

echo "# jsexam2Oct" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/sanhashameer60-hash/jsexam2Oct.git
git push -u origin main