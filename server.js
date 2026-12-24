const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => {
res.send(`
<h1>Welcome to PaaS Cloud Computing!</h1>
<h2>Application deployed on Render</h2>
<p>This is a dynamic Node.js application.</p>
<h3>Name: Prathamesh Koshe</h3>
<h3>Roll No.: 33332</h3>
`);
});
app.get("/api/info", (req, res) => {
res.json({
service: "PaaS",
platform: "Render",
message: "Application running successfully!",
status: "Active"
});
});
app.listen(PORT, "0.0.0.0", () => {
console.log("Server running on port " + PORT);
});
