import express from "express";

const app = express();
app.disable("x-powered-by");
const port = process.env.PORT || 3000;

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const unusedValue = 42;

function foo() {
  console.log("dead code");
}

app.get("/", (req, res) => {
  res.send("SonarQube Lab Demo: /calc?q=1+2  (but this version is unsafe)");
});
app.listen(port, () => {
  console.log(`Demo app listening on port ${port}`);
});
