function EmployeeRow({ emp, deleteEmployee, startEdit }){

return(
<tr>

<td>
<img src={emp.image} width="50"/>
</td>

<td>{emp.name}</td>
<td>{emp.email}</td>
<td>{emp.salary}</td>

<td className={emp.status==="Active" ? "statusActive":"statusInactive"}>
{emp.status}
</td>

<td>
<button className="editBtn" onClick={()=>startEdit(emp.id)}>
Edit
</button>

<button className="delBtn" onClick={()=>deleteEmployee(emp.id)}>
Delete
</button>
</td>

</tr>
)
}

export default EmployeeRow