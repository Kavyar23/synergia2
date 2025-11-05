const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');

const app = express();
app.use(express.json());

const uri = "mongodb+srv://Kavya:kavya123@cluster0.yaqmab0.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

client.connect()
  .then(() => {
    console.log("Connected to MongoDB!");

    const db = client.db("eventdb"); 
    const eventCollection = db.collection("events");
    const bookingCollection = db.collection("bookings");


    app.get('/events', async (req, res) => {
      const events = await eventCollection.find().toArray();
      res.send(events);
    });

    app.post('/events/add', async (req, res) => {
      const { id, name, date, location } = req.body;
      await eventCollection.insertOne({ id, name, date, location });
      res.send("Event added successfully!");
    });

    app.get('/event/:id', async (req, res) => {
      const event = await eventCollection.findOne({ id: req.params.id });
      if (event) res.send(event);
      else res.send("Event not found");
    });

    app.put('/event/:id', async (req, res) => {
      const { name, date, location } = req.body;
      const result = await eventCollection.updateOne(
        { id: req.params.id },
        { $set: { name, date, location } }
      );
      if (result.modifiedCount > 0) res.send("Event updated successfully");
      else res.send("Event not found");
    });

    app.delete('/event/:id', async (req, res) => {
      await eventCollection.deleteOne({ id: req.params.id });
      res.send("Event cancelled");
    });


    app.get('/api/bookings', async (req, res) => {
      const bookings = await bookingCollection.find().toArray();
      res.send(bookings);
    });

    app.post('/api/bookings', async (req, res) => {
      const { id, participantName, email, eventId } = req.body;
      await bookingCollection.insertOne({ id, participantName, email, eventId });
      res.send("Booking created successfully");
    });

    app.get('/api/bookings/:id', async (req, res) => {
      const booking = await bookingCollection.findOne({ id: req.params.id });
      if (booking) res.send(booking);
      else res.send("Booking not found");
    });

    app.put('/api/bookings/:id', async (req, res) => {
      const { participantName, email } = req.body;
      const result = await bookingCollection.updateOne(
        { id: req.params.id },
        { $set: { participantName, email } }
      );
      if (result.modifiedCount > 0) res.send("Booking details updated");
      else res.send("Booking not found");
    });

    app.delete('/api/bookings/:id', async (req, res) => {
      await bookingCollection.deleteOne({ id: req.params.id });
      res.send("Booking cancelled");
    });

    app.get('/', (req, res) => {
      res.send('Synergia Event Booking API with MongoDB is running!');
    });

    app.listen(3000, () => console.log("Server running on port 3000"));
  })
  .catch(err => console.error("MongoDB connection failed:", err));
