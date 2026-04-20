
document.addEventListener("DOMContentLoaded", function(){

  const form = document.getElementById("loginForm");
  const errorMsg = document.getElementById("errorMsg");

  form.addEventListener("submit", async function(e){

    e.preventDefault(); // يمنع reload

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try{

      const res = await fetch("/api/login",{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if(res.ok){

        localStorage.setItem("token", data.token);

        window.location.href = "/dashboard.html";

      } else {

        errorMsg.textContent = "Invalid username or password";

      }

    } catch(err){
      errorMsg.textContent = "Server error";
    }

  });

});