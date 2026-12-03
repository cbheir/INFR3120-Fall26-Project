
let express = require('express');
let router = express.Router();
// Import the Event model.
require('../models/event');
const Event = require('mongoose').model('Event');

// Temporary event data
let events = [
  {
    id: 1,
    name: 'Tech Conference',
    date: '2026-11-25',
    location: 'Toronto, Canada',
    description: 'A conference for tech enthusiasts and professionals.'
  },
  {
    id: 2,
    name: 'Music Festival',
    date: '2026-12-05',
    location: 'Oshawa',
    description: 'A festival featuring live music performances from letious artists.'
  },
  {
    id: 3,
    name: 'Art Exhibition',
    date: '2026-12-15',
    location: 'Whitby, Canada',
    description: 'An exhibition showcasing contemporary art from local artists.'
  }
];

// Display all events from MongoDB.
// Adapted from the INFR3120 MongoDB CRUD lectures.
router.get('/', async function(req, res, next) {
  try {
    let eventList = await Event.find({});
    
    res.render('events', {
      title: 'Curate Events',
      events: eventList
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
});
// Show the page to create an event
router.get('/create', function(req, res, next) {
  res.render('createEvent', {
    title: 'Create Event'
  });
});
// Display details for one event from MongoDB.
// Adapted from the INFR3120 November 16 CRUD lecture.
router.get('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let selectedEvent = await Event.findById(id);

    if (!selectedEvent) {
      return res.status(404).send('Event not found');
    }

    res.render('event-details', {
      title: selectedEvent.name,
      event: selectedEvent
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
});



// Display the edit form for an existing event.
// Adapted from the INFR3120 November 16 CRUD lecture.
router.get('/:id/edit', async function(req, res, next) {
  try {
    let id = req.params.id;
    let selectedEvent = await Event.findById(id);

    if (!selectedEvent) {
      return res.status(404).send('Event not found');
    }

    res.render('edit-event', {
      title: 'Edit Event',
      event: selectedEvent
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
});


// Update an existing event in MongoDB.
// Adapted from the INFR3120 November 16 CRUD lecture.
router.post('/:id/edit', async function(req, res, next) {
  try {
    let id = req.params.id;

    let updatedEvent = {
      name: req.body.name,
      date: req.body.date,
      location: req.body.location,
      description: req.body.description
    };

    let result = await Event.findByIdAndUpdate(
    id,
    updatedEvent,
    { runValidators: true }
);

    if (!result) {
      return res.status(404).send('Event not found');
    }

    res.redirect('/events');
  } catch (error) {
    console.error(error);
    next(error);
  }
});


// Delete an event from MongoDB.
// Adapted from the INFR3120 November 16 CRUD lecture.
router.post('/:id/delete', async function(req, res, next) {
  try {
    let id = req.params.id;

    let result = await Event.deleteOne({ _id: id });

    if (result.deletedCount === 0) {
      return res.status(404).send('Event not found');
    }

    res.redirect('/events');
  } catch (error) {
    console.error(error);
    next(error);
  }
});


// Create a new event in MongoDB.
// Adapted from the INFR3120 MongoDB CRUD lectures.
router.post('/create', async function(req, res, next) {
  try {
    let newEvent = new Event({
      name: req.body.name,
      date: req.body.date,
      location: req.body.location,
      description: req.body.description
    });

    await newEvent.save();

    res.redirect('/events');
  } catch (error) {
    console.error(error);
    next(error);
  }
});
module.exports = router;
