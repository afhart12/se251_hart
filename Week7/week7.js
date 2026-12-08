// JavaScript Document

function validateForm() {
    let fName = document.getElementById("first-name");
    let lName = document.getElementById("last-name");
    let email = document.getElementById("email");
    let cEmail = document.getElementById("confirm-email");
    let phone = document.getElementById("phone");

    let namePattern = /^[A-Za-z\-]+$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phonePattern = /^\d{10}$/;

    let errors = [];
    function setError(errorId, labelId) {
        document.getElementById(errorId).innerHTML = "*";
        document.getElementById(labelId).className = "errorLabel";
    }

    function clearError(errorId, labelId) {
        document.getElementById(errorId).innerHTML = "";
        document.getElementById(labelId).className = "normalLabel";
    }

    if (fName.value === "") {
        setError("fn-error", "fn-label");
        errors.push("Please fill in your first name.");
    } else if (!namePattern.test(fName.value)) {
        setError("fn-error", "fn-label");
        errors.push("Your first name cannot include special characters.");
  }

  // Last name
    if (lName.value === "") {
        setError("ln-error", "ln-label");
        errors.push("Please fill in your last name.");
    }
    else if (!namePattern.test(lName.value)) {
        setError("ln-error", "ln-label");
        errors.push("Your last name cannot include special characters.");
    }

  // Email
    if (!emailPattern.test(email.value)) {
        setError("email-error", "email-label");
        errors.push("Please enter a valid email.");
    }

  // Confirm email
    if (cEmail.value !== email.value) {
        setError("confirm-error", "confirm-label");
        errors.push("Emails do not match.");
    }

  // Phone
    if (!phonePattern.test(phone.value)) {
        setError("phone-error", "phone-label");
        errors.push("Phone number must be exactly 10 digits.");
    }

    let errorsDiv = document.getElementById("errors");
    let confirmationDiv = document.getElementById("confirmation");
    let confirmationText = document.getElementById("info");

  if (errors.length > 0) {
    errorsDiv.innerHTML = errors.join("<br>");
    errorsDiv.style.display = "block";
    confirmationDiv.style.display = "none";
  } 
  else {
    errorsDiv.style.display = "none";
    document.getElementById("form").style.display = "none";

    let person = { fname: fName.value, lname: lName.value, email: email.value, phone: phone.value };

    let formattedPhone =
        person.phone.substring(0,3) + "-" +
        person.phone.substring(3,6) + "-" +
        person.phone.substring(6);

    confirmationText.innerHTML =
      `Name: ${person.fname} ${person.lname}<br>
       Email: ${person.email}<br>
       Phone: ${formattedPhone}`;

    confirmationDiv.style.display = "block";
  }};