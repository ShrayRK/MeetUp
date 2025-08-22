const express = require("express")
const cors = require("cors")
require("dotenv").config()
const app = express()
const { InitializeDatabase } = require("./db/db.connect");
const Event = require("./models/event.models");

InitializeDatabase();

const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());

async function addEvent(newEvent){
    try {
        const event = new Event(newEvent);
        const saveEvent = await event.save();
        return saveEvent;
    } catch (error) {
        throw error;
    }
} 

app.post("/events", async (req, res) => {
    try {
        const savedEvent = await addEvent(req.body)
        res.status(202).json({message: "Event added."})
    } catch (error) {
        res.status(500).json({ error: "Failed to add Event."})
    }
})

async function allEventsData(){
    try {
        const eventData = await Event.find()
        return eventData;
    } catch (error) {
        console.log("Error in fetching Events", error)
    }
}

app.get("/events", async (req, res) => {
    try {
        const events = await allEventsData()
        if (events.length != 0) {
            res.json(events)
        } else {
            res.status(404).json({error: "Events data not found."})            
        }
    } catch (error) {
        res.status(500).json({error: "No events found."})
    }
})

async function findByTitle(eventTitle){
    try {
        const eventByTitle = await Event.findOne({title: eventTitle})
        return eventByTitle
    } catch (error) {
        throw error;
    }
}

app.get("/events/:title", async (req, res) => {
        try {
            const event = await findByTitle(req.params.title)
            if (event) {
                res.json(event)
            } else {
                res.status(404).json({error: "Event by this name is not found."})
            }
        } catch (error) {
            res.status(500).json({error: "No event found."})
        }
    })

async function findByTag(eventTag){
    try {
        const eventByTag = await Event.findOne({tag: eventTag})
        return eventByTag
    } catch (error) {
        throw error;
    }
}

app.get("/events/tag/:tag", async (req, res) => {
        try {
            const event = await findByTag(req.params.tag)
            if (event) {
                res.json(event)
            } else {
                res.status(404).json({error: "Event by tag is not found."})
            }
        } catch (error) {
            res.status(500).json({error: "No event found."})
        }
    })

    const PORT = process.env.PORT || 3000
    app.listen(PORT, () => {
        console.log(`Server running on ${PORT}`)
    })