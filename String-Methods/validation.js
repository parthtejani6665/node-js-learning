const password = 'Parth@1234';

if (password.length < 8) {
    console.log('Password must be at least 8 characters long.');
} else if (!/[A-Z]/.test(password)) {
    console.log('Password must contain at least one uppercase letter.');
} else if (!/[a-z]/.test(password)) {
    console.log('Password must contain at least one lowercase letter.');
} else if (!/[0-9]/.test(password)) {
    console.log('Password must contain at least one digit.');
} else if (!/[@$!%*?&]/.test(password)) {
    console.log('Password must contain at least one special character (@, $, !, %, *, ?, &).');
} else {
    console.log('Password is valid.');
}


// innclude method
const email = "user@gmail.com";

if (email.includes("@")) {
  console.log("Valid email format");
} else {
  console.log("Invalid email");
}


// startsWith and endsWith methods
const filename = "document.pdf";

if (filename.startsWith("doc") && filename.endsWith(".pdf")) {
  console.log("This is a PDF document.");
} else {
  console.log("This is not a PDF document.");
}



// Real-world example
function login(username, password) {
  username = username.trim().toLowerCase();

  if (password.length < 6) {
    return "Password too short";
  }

  if (!username.includes("@")) {
    return "Invalid email";
  }

  return `Welcome ${username}`;
}

console.log(login("  USER@MAIL.COM  ", "secret123"));
