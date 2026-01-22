function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchData() {
  await wait(1000);
  console.log("Data received");
}

fetchData();


// Real background example
function getUserFromDB() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ id: 1, name: "Parth" });
    }, 1000);
  });
}

async function getUser() {
  const user = await getUserFromDB();
  console.log(user);
}

getUser();


// always wrap async code in try/catch
async function fetchWithErrorHandling() {
  try {
    const user = await getUserFromDB();
    console.log(user);
  } catch (error) {
    console.error("Error fetching user:", error);
  }
}

fetchWithErrorHandling();


// Combining with backend API calls
async function fetchFromAPI() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error fetching from API:", error);
  }
}

fetchFromAPI();