import { get } from "node:http";

const user = ["Parth", "Sarvadhisolution", "Interns"];

function getUsers() {
    return user;
}

console.log(getUsers());



// how DB calls behave in real apps.
// simulates async database call
function getUsersFromDB(callback) {
    setTimeout(() => {
        callback(["Parth", "Sarvadhisolution", "Interns"]);
    }, 3000);
}

getUsersFromDB((users) => {
    console.log(users);
});