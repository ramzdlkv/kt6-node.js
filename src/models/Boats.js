import mongoose from "mongoose";

const boatSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true
    }, 
    capacity:{
        type: Number,
        required: true,
        min: 1
    },
    pricePerDay:{
        type: Number,
        required: true,
        min: 0
    },
    images: {
        type: Array,
        default: []
    },
    status:{
        type: String,
        required: true,
        trim: true
    },
    categoryId: {
        type: String,
        required: true,
        trim: true
    },
}, { timestamps: true })

export default mongoose.model("Boats" , boatSchema)