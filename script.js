// login logic
const loginForm = document.getElementById("loginForm");
if (loginForm){
     loginForm.addEventListener("submit", (e) =>
 {
    e.preventDefault();
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    if (user === "unknown" && pass === "575758")
     {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "menu.html";
     } 
    else
     {
    alert("Username atau Password salah!");
     }
 });
}
// cek login
if (window.location.pathname.includes("menu.html"))
{
    const isLoggedIn = localStorage.getItem("loggedIn");
    if (!isLoggedIn)
    {
        window.location.href = "index.html";
    }
}
// Logout
function logout() {
     alert("Anda telah logout!");
     window.location.href = "login.html";
}