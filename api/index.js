const express = require("express");
const bodyParser = require("body-parser");
const admin = require("firebase-admin");

const app = express();
app.use(bodyParser.json());

// Initialize Firebase Admin SDK
const serviceAccount = require("./nordstoneapp-c4bba-firebase-adminsdk-bdqjw-db099c8424.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

app.get("/", (req, res) => res.send("Express on Vercel"));

app.post("/send-notification", (req, res) => {
  const { token, notification } = req.body;

  const message = {
    notification,
    token,
  };

  admin
    .messaging()
    .send(message)
    .then((response) => {
      res.status(200).send({ success: true, response });
    })
    .catch((error) => {
      res.status(500).send({ success: false, error });
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
