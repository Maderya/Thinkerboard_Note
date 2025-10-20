import express from "express"
// import router
import notesRoutes from "./routes/notesRoutes.js"
// import DB
import { connectDB } from "./config/db.js";
// import cors library
import cors from "cors"

// config .env
import dotenv from "dotenv"

// import middleware
import rateLimiter from "../middleware/rateLimiter.js";

// link with .env file
dotenv.config();
const PORT = process.env.PORT || 5001;

// init web app with express
const app = express();

// middleware
/** part that bridge between client (user) and API
 * 
 */
app.use(cors({ origin: "http://localhost:5173" })); // use to eliminate Cross Origin Resource Sharing
app.use(express.json()); //this middleware will parse JSON bodies
app.use(rateLimiter); // to limit user request 

/**
 * Cross Origin Resource Sharing (CORS)
 * is a built-in browser security system
 * when a website access data from other website
 * in this localhost case, address for backend and frontend are different
 * thus we need to eliminate cors
 */


// link with routes + URL prefix(e.g : /api/notes)
app.use("/api/notes", notesRoutes)

// connect to DB then start the web app
connectDB().then(() => {
   // start web app at port
   app.listen(PORT, () => {
      console.log("Server started on PORT : ", PORT);
   });
})









// simples form of API
/**
 * app.get(endpoint){controller}; called router
 * inside of it called controller
 */

/**
 * HTML methods:
 * GET  : get some post
 * POST : create a post
 * PUT : update a post
 * DELETE : delete a post
 */
// app.get("/api/notes",(req,res)=>{
//    res.status(200).send('you got 5 notes');
// });

