import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  genre: { type: String, default: "Other" },
  releaseYear: Number,
  rating: Number,
  poster: String,
  backdrop: String,
  videoUrl: String
}, { timestamps: true });

export default mongoose.model("Movie", movieSchema);
