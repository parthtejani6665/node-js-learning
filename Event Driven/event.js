import { readFile } from "fs";

console.log("Before file read");

readFile("data.txt", "utf8", (err, data) => {
  console.log("Event: File read completed");
  console.log(data);
});

console.log("After file read");
