const express = require("express");

const app = express();

app.use(express.json());

app.post("/price", (req, res) => {

  const { zip } = req.body;

  let price = 1499;

  if (zip === "10001") {
    price = 1699;
  }

  if (zip === "90210") {
    price = 1799;
  }

  res.json({
    success: true,
    price
  });

});

app.listen(3000, () => {
  console.log("Server running");
});