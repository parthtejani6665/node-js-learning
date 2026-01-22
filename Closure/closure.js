// 1) closure in callback function
function fetchData(userId ) {
    setTimeout(() => {
        console.log(`Fetche data from user:${userId}`);
    }, 1000);
}

fetchData(44);

// real use in backend server
function getUser(userId) {
    return function getUserPosts() {
        console.log(`Fetch posts for user: ${userId}`);
    }
}

const userPosts = getUser(55);
userPosts();


// 2) closure in middleware
function createLogger(prefix) {
    return function (req) {
        console.log(prefix, req.url);
    };
}

const logger = createLogger("[API]");
logger({ url: "/login" });
logger({ url: "/users" });

// Express style concept
function checkRole(role) {
    return function(user) {
        if (user.role === role) {
            console.log(`Access granted to ${user.name} with role ${role}`);
        } else {
            console.log(`Access denied to ${user.name}. Required role: ${role}`);
        }
    }
}
const adminCheck = checkRole("admin");
adminCheck({ name: "Alice", role: "admin" });
adminCheck({ name: "Bob", role: "user" });


// 3) closure for private variables
function Counter() {
    let count = 0; // private variable

    return {
        increment: function() {
            count++;
            console.log(count);
        },
        decrement: function() {
            count--;
            console.log(count);
        },
        getCount: function() {
            return count;
        }
    };
}

const counter = Counter();
counter.increment(); 
counter.increment(); 
counter.decrement(); 
console.log(counter.getCount()); 

// Backend use case
function tokenManager() {
  let token = "secret-token";

  return {
    getToken() {
      return token;
    }
  };
}

const manager = tokenManager();
console.log(manager.getToken());


// Advance backend pattern
function createCache() {
  const cache = {};

  return function (key, value) {
    if (cache[key]) {
      return cache[key];
    }
    cache[key] = value;
    return value;
  };
}

const cacheFn = createCache();

console.log(cacheFn("user1", "Parth"));
console.log(cacheFn("user1", "Ignored")); // cached
