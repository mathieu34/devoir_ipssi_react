import type { Request, Response } from "express";
import Movie from "../models/movie.model.js"


export async function createMovie(req: Request, res: Response) {
  try {
    // Récupérer les données
    const movieData = req.body;

    // Créer une instance
    const movie = new Movie(movieData);

    // Sauvegarder
    const savedMovie = await movie.save(); //save methdoe fournit par mongoose

    // Répondre
    res.status(201).json(savedMovie);

  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
}

export async function getAllMovies(req: Request, res: Response) {
  try {
    const filter: any = {};
    const sortOption: any = {};

    // title contains (case-insensitive)
    if (req.query.title) {
      const title = String(req.query.title);
      filter.title = { $regex: title, $options: "i" };
    }
    
    

    // genre exact match
    if (req.query.genre) {
      filter.genre = String(req.query.genre);
    }

    // sort by year desc
    if (req.query.sort === "year") {
      sortOption.year = -1;
    }

    console.log("QUERY:", req.query);
    console.log("FILTER:", filter);
    console.log("SORT:", sortOption)
    
    const movies = await Movie.find(filter).sort(sortOption);
    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}


export const getMovieById = async (req: Request, res: Response) => {
  try {
    // ○ Entrée : récupérer l'id depuis l'URL
    const { id } = req.params;

    // ○ Action : chercher en base
    const movie = await Movie.findById(id);

    // ○ Condition critique : si non trouvé → 404
    if (!movie) {
      return res.status(404).json({ message: "Film non trouvé" });
    }

    // ○ Réponse Succès : 200 + film
    return res.status(200).json(movie);

  } catch (error) {
    // Gestion d'erreur (ex: mauvais format d'id)
    return res.status(500).json({
      message: "Erreur lors de la récupération du film",
      error: error instanceof Error ? error.message : error
    });
  }
};


export async function updateMovie(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const updatedMovie = await Movie.findByIdAndUpdate(
      id,
      req.body,
      { new: true } // retourne le document mis à jour
    );

    if (!updatedMovie) {
      return res.status(404).json({ message: "Film non trouvé" });
    }

    return res.status(200).json(updatedMovie);

  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de la mise à jour du film",
      error: error instanceof Error ? error.message : error
    });
  }
}


export async function deleteMovie(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const deletedMovie = await Movie.findByIdAndDelete(id);

    if (!deletedMovie) {
      return res.status(404).json({ message: "Film non trouvé" });
    }

    return res.status(200).json({
      message: "Film supprimé avec succès"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de la suppression du film",
      error: error instanceof Error ? error.message : error
    });
  }
}
