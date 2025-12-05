document.addEventListener("DOMContentLoaded", () => {
const form = document.getElementById("form1");
const message = document.getElementById("message");

  // Hide the message initially
message.style.display = "none";

form.addEventListener("Submit", (e) => {
    e.preventDefault(); // Stop form from reloading the page

    // Optional: validate fields here

    // Show the message
    message.style.display = "block";
});
});