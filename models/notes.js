import mongoose from "mongoose";

const notesSchema = new mongoose.Schema(
    {
        userId:{type:mongoose.Schema.Types.ObjectId, ref:"User",required:true},
        title:{type:String},
        description:{type:String},
        pinned: { type: Boolean, default: false }   //  new field
     },
     { timestamps: true }
);


const Notes = mongoose.model("notes",notesSchema)

export default Notes