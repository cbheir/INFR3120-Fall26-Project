const express = require('express');
const router = express.Router();

require('../models/event');
const Event = require('mongoose').model('Event');

// Retrieve all events as JSON.
// Adapted from the INFR3120 MongoDB slideshow
// and November 16 CRUD lecture.
router.get('/', async function(req, res, next) {
    try {
        let eventList = await Event.find({});

        res.status(200).json(eventList);
    } catch (error) {
        console.error(error);
        next(error);
    }
});

// Retrieve an individual event as JSON.
// Adapted from the INFR3120 November 16 CRUD lecture
// and MongoDB slideshow.
router.get('/:id', async function(req, res, next) {
    try {
        let id = req.params.id;
        let selectedEvent = await Event.findById(id);

        if (!selectedEvent) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        res.status(200).json(selectedEvent);
    } catch (error) {
        console.error(error);
        next(error);
    }
});

// Create a new event through the REST API.
// Adapted from the INFR3120 MongoDB slideshow
// and November 16 CRUD lecture.
router.post('/', async function(req, res, next) {
    try {
        let newEvent = new Event({
            name: req.body.name,
            date: req.body.date,
            location: req.body.location,
            description: req.body.description
        });

        await newEvent.save();

        res.status(201).json(newEvent);
    } catch (error) {
        console.error(error);
        next(error);
    }
});

// Update an existing event through the REST API.
// Adapted from the INFR3120 November 16 CRUD lecture
// and MongoDB slideshow.
router.put('/:id', async function(req, res, next) {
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
            { new: true }
        );

        if (!result) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        res.status(200).json(result);
    } catch (error) {
        console.error(error);
        next(error);
    }
});

// Delete an event through the REST API.
// Adapted from the INFR3120 November 16 CRUD lecture.
router.delete('/:id', async function(req, res, next) {
    try {
        let id = req.params.id;

        let result = await Event.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        res.status(200).json({
            message: 'Event deleted successfully'
        });
    } catch (error) {
        console.error(error);
        next(error);
    }
});

module.exports = router;