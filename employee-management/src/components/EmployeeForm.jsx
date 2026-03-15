import { useEffect, useState } from "react";

function EmployeeForm({ addEmployee, updateEmployee, editEmp }){

const [form,setForm]=useState({
name:"",
email:"",
phone:"",
salary:"",
status:"Active",
image:""
})

useEffect(()=>{
if(editEmp) setForm(editEmp)
},[editEmp])

const handleChange=(e)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const handleSubmit=(e)=>{
e.preventDefault()

if(!form.name || !form.email)
return alert("Fill required fields")

if(editEmp) updateEmployee(form)
else addEmployee(form)

setForm({
name:"",
email:"",
phone:"",
salary:"",
status:"Active",
image:""
})
}

return(
<form onSubmit={handleSubmit}>

<h2>{editEmp ? "Edit Employee" : "Add Employee"}</h2>

<input name="name" placeholder="Name" value={form.name} onChange={handleChange}/>

<input name="email" placeholder="Email" value={form.email} onChange={handleChange}/>

<input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange}/>

<input name="salary" placeholder="Salary" value={form.salary} onChange={handleChange}/>

<input name="image" placeholder="Image URL" value={form.image} onChange={handleChange}/>

<select name="status" value={form.status} onChange={handleChange}>
<option>Active</option>
<option>Inactive</option>
</select>

<button className="addBtn">
{editEmp ? "Update Employee" : "Add Employee"}
</button>

</form>
)
}

export default EmployeeForm