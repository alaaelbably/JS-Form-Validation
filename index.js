const form = document.getElementById("registrationForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const bio = document.getElementById("bio");
const nationalId = document.getElementById("nationalId");
const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const bioError = document.getElementById("bioError");
const nationalIdError = document.getElementById("nationalIdError");



form.addEventListener("submit", function (event) {
    event.preventDefault();
    let isValid = true;
    if (username.value.trim().length < 3) {
        usernameError.textContent = "Username must be at least 3 characters.";
        usernameError.classList.add("visible");
        isValid = false;
    } else {
        usernameError.textContent = "";
        usernameError.classList.remove("visible");
    }

    const passwordValue = password.value;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!passwordRegex.test(passwordValue)) {
        passwordError.textContent =
            "Password must be at least 8 characters and include uppercase, lowercase, and a number.";
        passwordError.classList.add("visible");
        isValid = false;
    } else {
        passwordError.textContent = "";
        passwordError.classList.remove("visible");
    }

 
    if (bio.value.trim().length > 200) {
        bioError.textContent = "Bio must not exceed 200 characters.";
        bioError.classList.add("visible");
        isValid = false;
    } else {
        bioError.textContent = "";
        bioError.classList.remove("visible");
    }

   
    const nid = nationalId.value.trim();
    const nidRegex = /^\d{14}$/;

    if (!nidRegex.test(nid)) {
        nationalIdError.textContent = "National ID must be 14 digits.";
        nationalIdError.classList.add("visible");
        isValid = false;
    } else if (nid[0] !== "2" && nid[0] !== "3") {
        nationalIdError.textContent = "National ID must start with 2 or 3.";
        nationalIdError.classList.add("visible");
        isValid = false;
    } else {
        const genderDigit = parseInt(nid[12]);
        const gender = genderDigit % 2 === 0 ? "Female" : "Male";
        console.log("Detected gender:", gender);
        nationalIdError.textContent = "";
        nationalIdError.classList.remove("visible");
    }

    if (isValid) {
        alert("Registration Successful!");
    }
});
