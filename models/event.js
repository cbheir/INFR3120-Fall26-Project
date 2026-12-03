const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the event document structure and required fields.
const EventSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    date: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    }
});

// Register the Event model.
mongoose.model('Event', EventSchema, 'Events');