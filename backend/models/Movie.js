import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  genre: [{ type: String }],
  language: { type: String, default: "Hindi" },
  durationMinutes: { type: Number, min: 1 },
  posterUrl: { type: String, default: "" },
  rating: { type: Number, min: 0, max: 10 },
  releaseDate: { type: Date },
  status: { type: String, enum: ["now_showing", "coming_soon"], default: "now_showing" }
}, { timestamps: true });

export default mongoose.model("Movie", movieSchema);
