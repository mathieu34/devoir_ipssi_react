import mongoose, { Schema, Document } from "mongoose";

interface IMovie extends Document { //vit à la compilation
    title: string,
    director : string, 
    year :  number, 
    genre :  string, 
    duration :  number,
    poster? : string; //optionnel 
    description? : string //optionnel 
}

const MovieSchema = new Schema<IMovie>({ //vit dans le runtime; définit la structures des données(règles pour les collections)
    title: {
        type: String,
        required: true
    },
    director: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    duration: {
        type: Number,
        required: true
    },
    poster: {
        type:String,
        require: false //optionnel
    },
    description: {
        type: String,
        required: false//optionnel
    },
    },
    {timestamps: true}
    );

export default mongoose.model<IMovie>('Movie', MovieSchema) 

