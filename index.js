function login() {
  console.log("Login button clicked!");

  const username = document.getElementById("username").value;
  console.log("Username entered:", username);

  const password = document.getElementById("password").value;
  console.log("Password entered:", password);

  const messageElement = document.getElementById("message");
  const welcomeElement = document.getElementById("welcome");

  if (username === "admin" && password === "admin") {
    console.log("Correct username and password!");
    messageElement.style.display = "none";
    welcomeElement.textContent = "Welcome to the Dashboard";
    welcomeElement.style.display = "block";
  } else {
    console.log("Incorrect username or password.");
    messageElement.textContent = "Wrong username or password";
    messageElement.style.display = "block";
    welcomeElement.style.display = "none";
  }
}
