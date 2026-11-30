const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the structure of an event document.
const EventSchema = new Schema({
    name: String,
    date: String,
    location: String,
    description: String
});

// Register the Event model.
mongoose.model('Event', EventSchema, 'Events');