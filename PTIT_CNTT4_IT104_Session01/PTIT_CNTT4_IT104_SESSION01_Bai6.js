function createUser(name, age = 18, role = "user") {
    return {
        name: name,
        age: age,
        role: role
    };
}

console.log(createUser("A"));
console.log(createUser("B", 19, "Admin"));

