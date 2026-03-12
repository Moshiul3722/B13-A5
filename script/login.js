document.getElementById("btn-login").addEventListener("click", function () {
  const userName = document.getElementById("userName").value;
  const password = document.getElementById("password").value;

  if (userName == "admin" && password == "admin123") {
    console.log("Login Ok");
    window.location.assign("../home.html");
  } else {
    console.log("Login failed");
    return;
  }
});
