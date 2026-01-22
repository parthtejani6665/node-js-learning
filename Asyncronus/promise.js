const fetchData = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Fetched data successfully!");
    }, 1000);
});

fetchData.then(data => {
    console.log("Data received:", data);
}).catch(error => {
    console.error("Error fetching data:", error);
});