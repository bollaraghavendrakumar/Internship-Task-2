const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value.trim();

let email = document.getElementById("email").value.trim();

let message = document.getElementById("message").value.trim();

let result = document.getElementById("formMessage");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(name=="" || email=="" || message==""){

result.style.color="red";

result.innerHTML="Please fill all fields.";

return;

}

if(!emailPattern.test(email)){

result.style.color="red";

result.innerHTML="Enter valid email.";

return;

}

result.style.color="green";

result.innerHTML="Form Submitted Successfully!";

form.reset();

});

function addTask(){

let input=document.getElementById("taskInput");

let task=input.value.trim();

if(task===""){

alert("Enter a task");

return;

}

let li=document.createElement("li");

li.innerHTML=task+" <span class='delete'>Delete</span>";

document.getElementById("taskList").appendChild(li);

input.value="";

li.querySelector(".delete").onclick=function(){

li.remove();

}

}