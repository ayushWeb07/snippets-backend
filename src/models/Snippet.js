// import packages
import mongoose, { Schema } from "mongoose";

// create the schema
const snippetSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      minlength: 6,
      index: true,
    },

    code: {
      type: String,
      required: true,
      minlength: 3,
    },
  },
  { timestamps: true }
);

// create the model
export const Snippet = mongoose.model("Snippet", snippetSchema);
