const users = [
    {
        username: "Parth",
        password: "Parth@123"
    }
];

function login(username, password) {
    const user = users.find(
        u => u.username === username && u.password === password)
        ;

        if (user) {
            console.log("Login Successful");
        } else {
            console.log("Invalid Credentials");
        }
}

login("Parth", "Parth@123");