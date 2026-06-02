document.getElementById("loginForm").addEventListener("submit", function(e){

e.preventDefault();

const email = document.getElementById("email").value.trim();
const password = document.getElementById("password").value;

let users = JSON.parse(localStorage.getItem("users")) || [];

const user = users.find(u => u.email === email && u.password === password);

if(!user){
document.getElementById("msg").innerText = "Invalid Email or Password";
return;
}

localStorage.setItem("loggedUser", JSON.stringify(user));

alert("Login Successful 🎉");

window.location.href = "home.html";

});