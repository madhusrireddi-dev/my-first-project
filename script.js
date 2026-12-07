document.addEventListener("DOMContentLoaded", function () {

    const message = document.createElement("p");
    message.textContent = "JavaScript is connected successfully!";
    document.body.appendChild(message);

    const button = document.getElementById("welcomeButton");

    button.addEventListener("click", function () {
        alert("Welcome to my website!");
    });

});
