console.log("Server started");
function handleRequest(req) {
  console.log("Request received:", req);
}
handleRequest({ url: "/login", method: "POST" });


console.error("Database connection failed");
try {
  throw new Error("DB error");
} catch (err) {
  console.error("Error occurred:", err.message);
}


console.warn("Password length is weak");
// if (users.length > 1000) {
//   console.warn("High user load detected");
// }


const users = [
  { id: 1, name: "Parth", role: "admin" },
  { id: 2, name: "Amit", role: "user" }
];
console.table(users);



console.time("loop");
for (let i = 0; i < 1e6; i++) {}
console.timeEnd("loop");

console.time("API Call");
// simulate async task
setTimeout(() => {
  console.timeEnd("API Call");
}, 1000);



const user = {
  name: "Parth",
  address: {
    city: "Delhi",
    zip: 110001
  }
};
console.dir(user, { depth: null });


const age = 16;
console.assert(age >= 18, "User is underage");



// Real-world example
function login(req) {
  console.log("Login request:", req.body);

  if (!req.body.email) {
    console.error("Email missing");
    return;
  }

  console.log("User authenticated");
}

login({ body: { email: "user@mail.com" } });
