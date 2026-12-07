
document.addEventListener("DOMContentLoaded", function () {
    const message = document.createElement("p");

    message.textContent = "JavaScript is connected successfully!";

    document.body.appendChild(message);
    
});
document.getElementById("welcomeButton").addEventListener("click", function() {
    alert("Welcome to my website!");
});
