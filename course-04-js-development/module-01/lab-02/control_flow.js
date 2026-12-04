let userRole = "admin";
let accessLevel;

if (userRole === "admin") {
    accessLevel = "Full access granted 100%";
} else if (userRole === "manager") {
    accessLevel = "Limited access granted 75%";
} else {
    accessLevel = "No access granted";
}

console.log("Access Level:", accessLevel);
