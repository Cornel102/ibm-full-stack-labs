let isLoggedIn = true;
let userMessage;
let pastorRole = "pastor";

if (isLoggedIn) {
    if (pastorRole === "pastor") {
        userMessage = "Welcome, Pastor!";
    } else {
        userMessage = "Welcome, User!";
    }
} else {
    userMessage = "Please log in to access the system.";
}

console.log("User Message:", userMessage);
