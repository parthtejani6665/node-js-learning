const requestBody = {
  email: "user@gmail.com",
  password: "secret123"
};

console.log(requestBody.email); // Accessing the email property
console.log(requestBody['password']); // Accessing the password property

requestBody.password = "newPassword";
console.log(requestBody.password); // Updated password

console.log("email" in requestBody); // true
console.log("username" in requestBody); // false


const userRecord = {
  id: 1,
  name: "Parth",
  email: "parth@mail.com",
  active: true
};

console.log(Object.keys(userRecord)); 
console.log(Object.values(userRecord));
console.log(Object.entries(userRecord));

Object.entries(userRecord).forEach(([key, value]) => {
  console.log(key, value);
});



const config = {
  port: 3000,
  env: "development",
  debug: true
};

if (config.debug) {
  console.log("Debug mode ON");
}

Object.freeze(config);

config.port = 4000; // Will NOT change
console.log(config.port); // 3000


const user = {};
user.name = "Parth";

delete user.name;
console.log(user.name); // undefined

// Cloning an object
const user1 = { name: "Parth" };
const user2 = { ...user1 };

user2.name = "Kevin";

console.log(user1.name); // Parth
console.log(user2.name); // Kevin



// Destructuring
const req = {
  body: {
    email: "sarvadhi@mail.com",
    password: "123456"
  }
};

const { email, password } = req.body;

console.log(email, password);
