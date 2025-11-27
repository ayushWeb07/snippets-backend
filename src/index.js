// import packages
import { connectToDB } from "./db/index.js";
import { app } from "./app.js";

import dotenv from "dotenv";
dotenv.config();

// connect to the db
connectToDB();

// start the server
const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
