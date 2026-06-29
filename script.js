let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

let input = document.getElementById("taskInput");

if(input.value.trim()==""){
alert("Enter Task");
return;
}

tasks.push({
name:input.value,
done:false
});

input.value="";

saveTask();

}

function displayTasks(){

let list=document.getElementById("taskList");

list.innerHTML="";

tasks.forEach((task,index)=>{

let li=document.createElement("li");

li.innerHTML=`

<span class="${task.done?'completed':''}" onclick="toggleTask(${index})">
${task.name}
</span>

<div class="actions">

<button onclick="editTask(${index})">Edit</button>

<button onclick="deleteTask(${index})">Delete</button>

</div>

`;

list.appendChild(li);

});

updateSummary();

}

function toggleTask(index){

tasks[index].done=!tasks[index].done;

saveTask();

}

function editTask(index){

let newTask=prompt("Edit Task",tasks[index].name);

if(newTask!=null && newTask!=""){

tasks[index].name=newTask;

saveTask();

}

}

function deleteTask(index){

tasks.splice(index,1);

saveTask();

}

function saveTask(){

localStorage.setItem("tasks",JSON.stringify(tasks));

displayTasks();

}

function updateSummary(){

let total=tasks.length;

let completed=tasks.filter(t=>t.done).length;

let pending=total-completed;

document.getElementById("total").innerHTML=total;

document.getElementById("completed").innerHTML=completed;

document.getElementById("pending").innerHTML=pending;

}

function searchTask(){

let input=document.getElementById("search").value.toLowerCase();

let li=document.querySelectorAll("li");

li.forEach(item=>{

let text=item.innerText.toLowerCase();

item.style.display=text.includes(input)?"flex":"none";

});

}