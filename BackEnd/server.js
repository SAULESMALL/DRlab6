// Import the Express framework to create a web server
import express from 'express';
const app = express(); // Initialize the Express application
const port = 3000; // Define the port number where the server will listen

// Import and enable CORS (Cross-Origin Resource Sharing)
// This allows requests from other domains (useful for frontend-backend communication)
import cors from 'cors';
app.use(cors());

// Set custom HTTP headers to handle CORS manually
// This provides more control over allowed origins, methods, and headers
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*"); // Allow all origins
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS"); // Allowed HTTP methods
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept"); // Allowed request headers
  next(); // Pass control to the next middleware
});

// Import body-parser to parse incoming request bodies
// It allows Express to read JSON and form data in POST requests
import bodyParser from 'body-parser';
app.use(bodyParser.urlencoded({ extended: true })); // Parse URL-encoded data
app.use(bodyParser.json()); // Parse JSON data
// Connect to MongoDB Atlas using Mongoose
import mongoose from 'mongoose';
mongoose.connect('mongodb+srv://saulesmall7_db_user:<db_admin>@cluster1.tzalbhg.mongodb.net/?appName=Cluster1');

// Define the schema (structure) for a "Movie" document
// Each movie will include a title, year, and poster field
const movieSchema = new mongoose.Schema({
  title: String,
  year: String,
  poster: String
});

// Create a Mongoose model based on the schema
// This model lets us interact with the "movies" collection in MongoDB
const movieModel = mongoose.model('Movie', movieSchema);

// Define a simple GET route for the root URL
app.get('/', (req, res) => {
  res.send('Hello World'); // Send a response back to the client
});

// Define a GET endpoint that returns a JSON list of movies
app.get('/api/movies', async(req, res) => {
  // const myMovies = [
  //   {
  //     "Title": "Avengers: Infinity War (server)",
  //     "Year": "2018",
  //     "imdbID": "tt4154756",
  //     "Type": "movie",
  //     "Poster": "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg"
  //   },
  //   {
  //     "Title": "Captain America: Civil War (server)",
  //     "Year": "2016",
  //     "imdbID": "tt3498820",
  //     "Type": "movie",
  //     "Poster": "https://m.media-amazon.com/images/M/MV5BMjQ0MTgyNjAxMV5BMl5BanBnXkFtZTgwNjUzMDkyODE@._V1_SX300.jpg"
  //   },
  //   {
  //     "Title": "World War Z (server)",
  //     "Year": "2013",
  //     "imdbID": "tt0816711",
  //     "Type": "movie",
  //     "Poster": "https://m.media-amazon.com/images/M/MV5BNDQ4YzFmNzktMmM5ZC00MDZjLTk1OTktNDE2ODE4YjM2MjJjXkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg"
  //   }
  // ];

  // Respond with a JSON object containing the movie array
  const movies = await movieModel.find({});
  res.json({ myArray: myMovies });
});

app.get('/api/movie/:id', async (req, res) => {
  const movie = await movieModel.findById(req.params.id);
      // Send the movie document back as a response
  res.send(movie);
});

// Define a POST endpoint for /api/movies
// It receives data from the client and logs it to the console
app.post('/api/movies', async (req, res) => {

     // Extract the title, year, and poster from the request body (sent by the frontend)
  const { title, year, poster } = req.body;

  const newMovie = new movieModel({ title, year, poster });
   // Save the new movie document to MongoDB
  await newMovie.save();
  console.log( "movie saved");
    // Respond to the client confirming the movie was created
  res.status(201).json({ message: 'Movie created successfully', movie: newMovie });
})

// Start the server and listen for incoming requests on the defined port
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});