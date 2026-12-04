const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.json());

const dataFilePath = path.join(__dirname, "data.json");

app.post("/api/data", (req, res) => {
    const postData = req.body;
    console.log("Отримано дані від клієнта:", postData);

    const records = JSON.parse(fs.readFileSync(dataFilePath, "utf8"));
    records.push(postData);
    fs.writeFileSync(dataFilePath, JSON.stringify(records, null, 2));

    res.json({ message: "Дані успішно отримано на сервері" });
});

app.listen(5000, () => {
    console.log("Server started on port 5000");
});
