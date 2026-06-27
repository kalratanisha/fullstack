const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Home Route Working");
});

app.post("/bfhl", (req, res) => {
    console.log("POST /bfhl was called");
    console.log(req.body);

    res.json({
        success: true,
        received: req.body
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});