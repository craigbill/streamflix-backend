import express from "express";
import mongoose from "mongoose";
import Movie from "../models/Movie.js";
import User from "../models/User.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Keep the specific watchlist route before /:id to avoid route collisions.
router.get("/user/watchlist", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("watchlist");
    if (!user) return res.status(404).json({ message: "User not found." });
    return res.json(user.watchlist);
  } catch (error) {
    console.error("Watchlist error:", error);
    return res.status(500).json({ message: "Could not retrieve watchlist." });
  }
});

router.get("/", async (_req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    return res.json(movies);
  } catch (error) {
    console.error("Movie list error:", error);
    return res.status(500).json({ message: "Could not fetch movies." });
  }
});

router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid movie ID." });
    }
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: "Movie not found." });
    return res.json(movie);
  } catch (error) {
    return res.status(500).json({ message: "Could not fetch movie." });
  }
});

router.post("/:id/watchlist", auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid movie ID." });
    }
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: "Movie not found." });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found." });

    if (!user.watchlist.some(id => id.equals(movie._id))) {
      user.watchlist.push(movie._id);
      await user.save();
    }
    return res.json({ message: "Movie added to watchlist." });
  } catch (error) {
    console.error("Add watchlist error:", error);
    return res.status(500).json({ message: "Could not update watchlist." });
  }
});

router.delete("/:id/watchlist", auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid movie ID." });
    }
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found." });

    user.watchlist = user.watchlist.filter(id => !id.equals(req.params.id));
    await user.save();
    return res.json({ message: "Movie removed from watchlist." });
  } catch (error) {
    console.error("Remove watchlist error:", error);
    return res.status(500).json({ message: "Could not remove movie." });
  }
});

export default router;
