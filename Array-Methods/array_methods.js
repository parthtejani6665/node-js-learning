// Imagine this data comes from a database

const users = [
  { id: 1, name: "Parth", role: "admin", active: true, salary: 50000 },
  { id: 2, name: "Amit", role: "user", active: false, salary: 30000 },
  { id: 3, name: "Ravi", role: "user", active: true, salary: 40000 },
  { id: 4, name: "Neha", role: "manager", active: true, salary: 60000 }
];

console.log("Original Users:", users);


// length – Count records

console.log("Total users:", users.length);


// push – Add new record

users.push({
  id: 5,
  name: "Sita",
  role: "user",
  active: true,
  salary: 35000
});
console.log("After push:", users.length);


// pop – Remove last record

users.pop();
console.log("After pop:", users.length);


// filter – Get specific records
// (Active users only)

const activeUsers = users.filter(user => user.active);
console.log("Active users:", activeUsers);


// find – Get one record
//   (Used in login / profile)

const adminUser = users.find(user => user.role === "admin");
console.log("Admin user:", adminUser);


// map – Transform data (API response)

const userNames = users.map(user => user.name);
console.log("User names (API response):", userNames);


// forEach – Loop (logging / side effects)

console.log("User list:");
users.forEach(user => {
  console.log(`- ${user.name} (${user.role})`);
});


// reduce – Business logic
// (Total salary calculation)

const totalSalary = users.reduce((sum, user) => {
  return sum + user.salary;
}, 0);

console.log("Total salary:", totalSalary);


// some – Check condition (ANY)
// (Is there any admin?)

const hasAdmin = users.some(user => user.role === "admin");
console.log("Has admin:", hasAdmin);


// every – Check condition (ALL)
// (Are all users active?)

const allActive = users.every(user => user.active);
console.log("All users active:", allActive);


// includes – Check existence

const roles = users.map(user => user.role);
console.log("Roles include admin:", roles.includes("admin"));


// slice – Pagination (NON-mutating)

const firstTwoUsers = users.slice(0, 2);
console.log("First two users:", firstTwoUsers);


// splice – Modify array (mutating)
// (Remove one user)

const copiedUsers = [...users]; // safe copy
copiedUsers.splice(1, 1);
console.log("After splice (copy):", copiedUsers);


// sort – Sorting data

const sortedBySalary = [...users].sort((a, b) => a.salary - b.salary);
console.log("Sorted by salary:", sortedBySalary);


// chain methods – REAL BACKEND STYLE


const activeUserNames = users
  .filter(user => user.active)
  .map(user => user.name);

console.log("Active user names:", activeUserNames);


console.log("Array methods demo completed successfully");
