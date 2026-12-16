
const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("\n===== FILE SYSTEM MANAGEMENT =====");
console.log("1. Create a File");
console.log("2. Read a File");
console.log("3. Append to a File");
console.log("4. Delete a File");
console.log("5. Exit");

rl.question("\nEnter your choice: ", (choice) => {

    switch (choice) {

        case '1':
            rl.question("Enter file name: ", (name) => {
                fs.writeFile(name, "Welcome to Node.js File System!", (err) => {
                    if (err) throw err;
                    console.log("File created successfully!");
                    rl.close();
                });
            });
            break;

        case '2':
            rl.question("Enter file name: ", (name) => {
                fs.readFile(name, 'utf8', (err, data) => {
                    if (err) {
                        console.log("File not found!");
                    } else {
                        console.log("File Content:", data);
                    }
                    rl.close();
                });
            });
            break;

        case '3':
            rl.question("Enter file name: ", (name) => {
                rl.question("Enter text to append: ", (text) => {
                    fs.appendFile(name, "\n" + text, (err) => {
                        if (err) throw err;
                        console.log("Content added successfully!");
                        rl.close();
                    });
                });
            });
            break;

        case '4':
            rl.question("Enter file name: ", (name) => {
                fs.unlink(name, (err) => {
                    if (err) {
                        console.log("File not found!");
                    } else {
                        console.log("File deleted successfully!");
                    }
                    rl.close();
                });
            });
            break;

        case '5':
            console.log("Thank you!");
            rl.close();
            break;

        default:
            console.log("Invalid choice!");
            rl.close();
    }
});
