const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
    },
    image:{
        type: String,
        required: true,
    },
    host:{
        type: String,
        required: true,
    },
    details:{
        type: String,
        required: true,
    },
    tags:[{
        type: String,
        required: true,
    }],
    information:[{
        type: String,
        required: true,
    }],
    timeAndDate:{
        type: Date,
        required: true,
    },
    duration:{
        type : String,
    },
    venue:{
        type: String,
        required: true,
    },
    price:{
        type: Number,
        required: true,
    },
    speaker:[{
        type: String,
        required: true,
    }],
    eventType:[{
        type: String,
        enum: ["Both", "Offline", "Online"],
        required: true,
    }]
},{
    timestamps: true,
});

const Event = mongoose.model("Event", EventSchema);

module.exports = Event;