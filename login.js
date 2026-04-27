let loginBtn = document.querySelector(".btn");

loginBtn.addEventListener("click", function () {

  let inputUser = document.querySelector(".user").value.trim();
  let inputPass = document.querySelector(".pass").value.trim();

  let savedUser = localStorage.getItem("username");
  let savedPass = localStorage.getItem("password");

  let error = document.querySelector(".error");

  if (inputUser === "" || inputPass === "") {
    error.textContent = "Fill all fields!";
    error.style.color = "red";

  } else if (inputUser === savedUser && inputPass === savedPass) {
        error.style.color = "green";
    error.textContent = "Login successful!";

    // redirect after 2 seconds
    setTimeout(() => {
      error.textContent = "Redirecting please wait...";
    }, 2000);
    
    sessionStorage.setItem("loggedIn", "true");
    
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 4000);

  } else {
    error.textContent = "Invalid username or password!";
    error.style.color = "red";
  }

});