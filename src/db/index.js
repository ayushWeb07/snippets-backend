// import packages
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

// connect to the DB
export const connectToDB = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
    console.log(`Successfuly connected to DB.`);
  } catch (error) {
    console.log(`Error while connecting to DB. ${error}`);
    process.exit(1);
  }
};
