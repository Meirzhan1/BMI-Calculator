const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post("/calculate-bmi", (req, res) => {
    const w = parseFloat(req.body.weight);
    const h = parseFloat(req.body.height);

    if (w <= 0 || h <= 0) {
        return res.send("Invalid height or weight!");
    }

    const bmi = w / (h * h);
    let category = "";
    let bmiClass = "";

    if (bmi < 18.5) {
        category = "Underweight";
        bmiClass = "underweight";
    } else if (bmi < 24.9) {
        category = "Normal weight";
        bmiClass = "normal";
    } else if (bmi < 29.9) {
        category = "Overweight";
        bmiClass = "overweight";
    } else if (bmi >= 30) {
        category = "Obese";
        bmiClass = "obese";
    }

    fs.readFile(path.join(__dirname, 'views', 'result.html'), 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error loading result page");
        }
        let resultHtml = data.replace('{{bmi}}', bmi.toFixed(2))
            .replace('{{category}}', category)
            .replace('{{bmiClass}}', bmiClass);
        res.send(resultHtml);
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
