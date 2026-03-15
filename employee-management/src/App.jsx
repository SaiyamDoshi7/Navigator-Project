import "./App.css";
import { useEffect, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

function App(){

const [employees,setEmployees]=useState([])
const [editEmp,setEditEmp]=useState(null)

useEffect(()=>{
const data=JSON.parse(localStorage.getItem("emps"))||[]
setEmployees(data)
},[])

useEffect(()=>{
localStorage.setItem("emps",JSON.stringify(employees))
},[employees])

const addEmployee=(emp)=>{
setEmployees([...employees,{...emp,id:Date.now()}])
}

const deleteEmployee=(id)=>{
if(confirm("Delete Employee ?"))
setEmployees(employees.filter(e=>e.id!==id))
}

const startEdit=(id)=>{
setEditEmp(employees.find(e=>e.id===id))
}

const updateEmployee=(emp)=>{
setEmployees(employees.map(e=>e.id===emp.id?emp:e))
setEditEmp(null)
}

const clearAllEmployees=()=>{
if(confirm("Clear All ?"))
setEmployees([])
}

return(
<div className="container">

<h1 className="center">Employee Dashboard</h1>

<div className="card">
<EmployeeForm
addEmployee={addEmployee}
updateEmployee={updateEmployee}
editEmp={editEmp}
/>
</div>

<div className="card">
<h3>Total Employees : {employees.length}</h3>
<button className="clearBtn" onClick={clearAllEmployees}>Clear All</button>
</div>

<div className="card">
<EmployeeList
employees={employees}
deleteEmployee={deleteEmployee}
startEdit={startEdit}
/>
</div>

</div>
)
}

export default App