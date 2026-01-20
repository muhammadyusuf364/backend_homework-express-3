const express = require("express");
const app = express();
const userRouter = require("./routes/users");
const productRouter = require("./routes/products");

app.use(express.json());

app.use("/users", userRouter);
app.use("/products", productRouter);

app.use((err, req, res, next) => {
  res.status(500).json({
    status: "error",
    message: err.message,
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
