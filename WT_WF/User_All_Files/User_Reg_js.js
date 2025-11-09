// User Registration Page Validation
document.getElementById("idregistrationform").addEventListener("submit", function(event) {
    event.preventDefault(); // prevent form submission

    // Get values
    var fullname = document.getElementById("idfullname").value.trim();
    var email = document.getElementById("idemail").value.trim();
    var phone = document.getElementById("idphone").value.trim();
    var pass = document.getElementById("idpass").value.trim();
    var confirmpass = document.getElementById("idconfirmpass").value.trim();

    // Check empty fields
    if (fullname === "" || email === "" || phone === "" || pass === "" || confirmpass === "") {
        alert("Please fill out all fields.");
        return;
    }

    // Basic name check
    if (fullname.length < 3) {
        alert("Full Name must be at least 3 characters long.");
        return;
    }

    // Email validation
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    // Phone validation (10 digits)
    if (isNaN(phone) || phone.length !== 10) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    // Password validation
    if (pass.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }

    // Confirm password check
    if (pass !== confirmpass) {
        alert("Passwords do not match.");
        return;
    }

    // If all valid → success
    alert("Registration Successful!");
    window.location.href = "D:\N_B_TECH_CSE\WT_WF\User_All_Files\User_Login.html"; // change path if needed
});
