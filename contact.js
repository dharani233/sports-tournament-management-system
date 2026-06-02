let isAdmin = false;

// Contact Form Submit
document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const phone = document.getElementById("phone").value.trim();
const subject = document.getElementById("subject").value.trim();
const message = document.getElementById("message").value.trim();

const phoneRegex = /^[0-9]{10}$/;

if(!phoneRegex.test(phone)){
  document.getElementById("phoneError").classList.remove("d-none");
  return;
}else{
  document.getElementById("phoneError").classList.add("d-none");
}

const contactData = {
id: Date.now(),
name,
email,
phone,
subject,
message,
time: new Date().toLocaleString()
};

let contacts = JSON.parse(localStorage.getItem("contactMessages")) || [];
contacts.push(contactData);
localStorage.setItem("contactMessages", JSON.stringify(contacts));

document.getElementById("successMsg").classList.remove("d-none");
document.getElementById("contactForm").reset();

setTimeout(()=>{
document.getElementById("successMsg").classList.add("d-none");
},3000);

});

// Admin Login
function adminLogin(){
const pass = prompt("Enter Admin Password:");

if(pass === "admin123"){
isAdmin = true;
document.getElementById("adminSection").classList.remove("d-none");
displayMessages();
}else{
alert("Wrong Password");
}
}

// Display Messages
function displayMessages(){

if(!isAdmin) return;

const messages = JSON.parse(localStorage.getItem("contactMessages")) || [];
const list = document.getElementById("messageList");
list.innerHTML = "";

if(messages.length === 0){
list.innerHTML = "<p>No Messages Found</p>";
return;
}

messages.forEach(msg=>{
list.innerHTML += `
<div class="card p-3 mb-3">
<strong>${msg.name}</strong> (${msg.email})<br>
Phone: ${msg.phone}<br>
Subject: ${msg.subject}<br>
Message: ${msg.message}<br>
<small>${msg.time}</small>
<br><br>
<button class="btn btn-sm btn-danger"
onclick="deleteMessage(${msg.id})">
Delete
</button>
</div>
`;
});
}

// Delete Message
function deleteMessage(id){
let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];
messages = messages.filter(m => m.id !== id);
localStorage.setItem("contactMessages", JSON.stringify(messages));
displayMessages();
}