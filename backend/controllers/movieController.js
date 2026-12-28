import Movie from "../models/Movie.js";

export async function getMovies(req, res, next) {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.search) filter.title = { $regex: req.query.search, $options: "i" };
    const movies = await Movie.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json({ movies });
  } catch (error) { next(error); }
}

export async function getMovieById(req, res, next) {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });
    res.json({ movie });
  } catch (error) { next(error); }
}
