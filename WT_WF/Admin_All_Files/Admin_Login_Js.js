// Admin Login Page Validation
document.getElementById("sbtbtn").addEventListener("click", function(event) {
    event.preventDefault(); // stop form submission

    // Get field values
    var email = document.getElementById("email").value.trim();
    var pass = document.getElementById("password").value.trim();

    // Check empty fields
    if (email === "" || pass === "") {
        alert("Please fill out all fields.");
        return;
    }

    // Basic email validation
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    // Password check
    if (pass.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }

    // If all valid → success
    alert("Admin Login Successful!");
    window.location.href = "D:\N_B_TECH_CSE\WT_WF\Admin_All_Files\A_Manage_Flights.html"; // change path if needed
});
