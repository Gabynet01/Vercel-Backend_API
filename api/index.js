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

//default
app.get("/", (req, res) => res.send("Express on Vercel"));

//send notification
app.post('/send-notification', (req, res) => {
  const { token, notification } = req.body;

  if (!token || !notification) {
    return res.status(400).send({ success: false, message: 'Token and notification are required' });
  }

  const message = {
    token: token,
    notification: {
      title: notification.title,
      body: notification.body,
    },
  };

  admin
    .messaging()
    .send(message)
    .then((response) => {
      console.log('Successfully sent message:', response);
      res.status(200).send({ success: true, response });
    })
    .catch((error) => {
      console.error('Error sending message:', error);
      res.status(500).send({ success: false, error });
    });
});
// Calculate endpoint
app.post('/calculate', (req, res) => {
  const { num1, num2, operation } = req.body;

  if (typeof num1 !== 'number' || typeof num2 !== 'number') {
    return res.status(400).json({ error: 'Invalid input: num1 and num2 should be numbers' });
  }

  let result;
  switch (operation) {
    case 'add':
      result = num1 + num2;
      break;
    case 'subtract':
      result = num1 - num2;
      break;
    case 'multiply':
      result = num1 * num2;
      break;
    default:
      return res.status(400).json({ error: 'Invalid operation' });
  }

  res.json({ result });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
