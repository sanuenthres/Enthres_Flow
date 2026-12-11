import express from "express";

const app = express();
app.use(express.json());

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Enthres API is running");
});

// User Register endpoint
app.post("/api/register", (req, res) => {
  const data = req.body;
  if (typeof data !== "object" || !data) {
    return res.status(400).json({
      message: "Missing Details",
    });
  }

  if (typeof data.fullName !== "string" || !data.fullName.trim()) {
    return res.status(400).json({
      message: "Fullname is missing",
    });
  }

  if (typeof data.email !== "string" || !data.email.trim()) {
    return res.status(400).json({
      message: "Email is missing",
    });
  }

  if (typeof data.password !== "string" || !data.password.trim()) {
    return res.status(400).json({
      message: "password is missing",
    });
  }

  res.status(200).json({
    success: true,
    message: "Complete details were received successfully",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on localhost:${PORT}`);
});
