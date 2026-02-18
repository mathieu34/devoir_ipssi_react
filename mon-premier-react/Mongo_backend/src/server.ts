import express from "express";
import mongoose from "mongoose";
import movieRoutes from "./routes/movie.routes.js";
import dotenv from "dotenv";
import cors from 'cors';

dotenv.config();

const app = express();

app.use(cors());  
app.use(express.json());

mongoose.connect(process.env.MONGO_URI as string);

app.use("/api/movies", movieRoutes);

app.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});

