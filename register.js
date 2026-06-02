document.getElementById("registerForm").addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const password = document.getElementById("password").value;
const confirmPassword = document.getElementById("confirmPassword").value;

if(password !== confirmPassword){
alert("Passwords do not match!");
return;
}

let users = JSON.parse(localStorage.getItem("users")) || [];

if(users.some(user => user.email === email)){
alert("Email already registered!");
return;
}

users.push({
name,
email,
password
});

localStorage.setItem("users", JSON.stringify(users));

alert("Registration Successful 🎉");

window.location.href = "login.html";

});
function togglePassword(id){
    const input = document.getElementById(id);

    if(input.type === "password"){
        input.type = "text";
    }else{
        input.type = "password";
    }
}