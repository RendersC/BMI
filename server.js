const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static("public"));


app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});


app.post("/calculate-bmi", (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
        return res.send(`
            <h2>Invalid input! Weight and height must be positive numbers.</h2>
            <a href="/">Go back</a>
        `);
    }

    const bmi = weight / (height * height);
    let category = "";
    let color = "";

    if (bmi < 18.5) {
        category = "Underweight";
        color = "blue";
    } else if (bmi < 24.9) {
        category = "Normal weight";
        color = "green";
    } else if (bmi < 29.9) {
        category = "Overweight";
        color = "yellow";
    } else {
        category = "Obese";
        color = "red";
    }

    res.send(`
        <h1>Your BMI Result</h1>
        <h2 style="color:${color}">BMI: ${bmi.toFixed(2)}</h2>
        <h3>Category: ${category}</h3>
        <a href="/">Back</a>
    `);
});

// Сервер
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
