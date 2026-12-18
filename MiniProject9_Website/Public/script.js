
// Change Website Theme
function changeTheme() {

    document.body.classList.toggle("dark-mode");

    const button = document.querySelector("button");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "Light Mode";
    } else {
        button.textContent = "Change Theme";
    }

}

// Welcome Message
window.onload = function() {
    console.log("Welcome to Nikhil's Website!");
};

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Please fill in all fields!";
        formMessage.style.color = "red";
    } 
    else {
        formMessage.textContent = "Thank you! Your message has been submitted.";
        formMessage.style.color = "green";

        document.getElementById("contactForm").reset();
    }

});