// User Login Page Validation + Redirect

// When user clicks on Login button
document.getElementById("idloginbtn").addEventListener("click", function(event) {
    event.preventDefault();

    var email = document.getElementById("idemail").value.trim();
    var pass = document.getElementById("idpass").value.trim();

    // Validation
    if (email === "" || pass === "") {
        alert("Please fill out all fields.");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    if (pass.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }

    // If all valid → go to user home page
    alert("Login Successful!");
    window.location.href = "D:\N_B_TECH_CSE\WT_WF\User_All_Files\User_Login.html"; // change path as needed
});