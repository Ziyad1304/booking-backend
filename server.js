const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

let bookings = [];

app.get('/', (req, res) => {
  res.json({ message: 'Booking Backend is running!' });
});

app.post('/api/book', (req, res) => {
  const { name, phone, service, date } = req.body;
  if (!name || !phone || !service || !date) {
    return res.json({ success: false, message: 'All fields required' });
  }
  const newBooking = { id: bookings.length + 1, name, phone, service, date };
  bookings.push(newBooking);
  res.json({ success: true, message: 'Booking saved!', booking: newBooking });
});

app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});