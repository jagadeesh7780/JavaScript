function validateForm() {
  let username = document.forms[0].elements[0].value.trim();
  let password = document.forms[0].elements[1].value;
  let confirmPassword = document.forms[0].elements[2].value;
  let mobile = document.forms[0].elements[6].value.trim();
  let address = document.forms[0].elements[8].value.trim();
  let userPattern = /^[A-Za-z][A-Za-z0-9_]{4,14}$/;
  let passPattern = /^\d{8}$/;
  let mobilePattern = /^[0-9]{10}$/;

  if (!userPattern.test(username)) {
    alert("Username must start with a capital letter and 8-10 characters");
    return false;
  }

  if (!passPattern.test(password)) {
    alert("Password must be contain  8 numbers");
    return false;
  }

  if (password !== confirmPassword) {
    alert("Password and Confirm Password must be same");
    return false;
  }

  if (!mobilePattern.test(mobile)) {
    alert("Phone number must contain exactly 10 digits");
    return false;
  }

  if (address.length < 10) {
    alert("Address must be at least 8 characters");
    return false;
  }

  alert("Registration Successful");
  return true;
}
