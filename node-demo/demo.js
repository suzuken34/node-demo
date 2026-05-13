const fs = require("fs");

const content = "Updated content!";

// Check if file already exists
if (fs.existsSync("message.txt")) {
  console.log("File already exists.");
} else {
  fs.writeFile("message.txt", content, (err) => {
    if (err) {
      console.log("Error:", err);
    } else {
      console.log("message.txt created successfully!");
    }
  });
}