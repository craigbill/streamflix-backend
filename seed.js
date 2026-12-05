import mongoose from "mongoose";
import dotenv from "dotenv";
import Movie from "./models/Movie.js";

dotenv.config();

const movies = [
  {
    title: "The Dark Knight",
    description: "Batman faces a criminal mastermind who wants to plunge Gotham into chaos.",
    genre: "Action",
    releaseYear: 2008,
    rating: 9.0,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    title: "Inception",
    description: "A skilled thief enters people's dreams to steal their secrets.",
    genre: "Sci-Fi",
    releaseYear: 2010,
    rating: 8.8,
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
  },
  {
    title: "Interstellar",
    description: "A team travels beyond Earth in search of a new home for humanity.",
    genre: "Adventure",
    releaseYear: 2014,
    rating: 8.7,
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
  },
  {
    title: "The Matrix",
    description: "A hacker discovers that reality is not what it seems.",
    genre: "Sci-Fi",
    releaseYear: 1999,
    rating: 8.7,
    poster: "https://image.tmdb.org/t/p/w500/p96dm7sCMn4VYAStA6siNz30G1r.jpg"
  },
  {
    title: "Gladiator",
    description: "A betrayed Roman general fights for justice and revenge.",
    genre: "Action",
    releaseYear: 2000,
    rating: 8.5,
    poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg"
  }
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  await Movie.deleteMany({});
  await Movie.insertMany(movies);
  console.log(`Seeded ${movies.length} sample movies.`);
} catch (error) {
  console.error("Seeding failed:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
