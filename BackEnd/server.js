// Import the Express framework to create the server
import express from 'express';
const app = express(); // Initialize an Express application

// Define the port number the server will listen on
// Lab uses port 3000 (same as your React app in the lab instructions)
const port = 3000;

// Import CORS middleware to allow cross-origin requests
import cors from 'cors';
app.use(cors()); // Enable CORS for all routes

// Custom middleware to set headers for all incoming requests
// Ensures the server allows requests from any origin and supports all methods
app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*"); // Allow any domain to access
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS"); // Allow these HTTP methods
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept"); // Allow these headers
  next(); // Move on to the next middleware or route
});

// Test route to check if the server is running
// Visiting http://localhost:3000/ will show "Hello World"
app.get('/', (req, res) => {
    res.send('Hello World');
});

// API route to return a list of movies in JSON format
app.get('/api/movies', (req, res) => {
    // Create an array of movie objects
    // Each object contains Title, Year, imdbID, Type, and Poster URL
    const movies = [
        {
            "Title": "Avengers: Infinity War",
            "Year": "2018",
            "imdbID": "tt4154756",
            "Type": "movie",
            "Poster": "https://example.com/poster1.jpg"
        },
        {
            "Title": "Captain America: Civil War",
            "Year": "2016",
            "imdbID": "tt3498820",
            "Type": "movie",
            "Poster": "https://example.com/poster2.jpg"
        },
        {
            "Title": "World War Z",
            "Year": "2013",
            "imdbID": "tt0816711",
            "Type": "movie",
            "Poster": "https://example.com/poster3.jpg"
        }
    ];

    // Send the movie array to the client as JSON
    // NOTE: Currently using the key 'asdfsdf' which is arbitrary
    // The React app expects a key like 'myArray' for consistency
    res.json({ asdfsdf: movies });
});

// POST route to handle adding a new movie
// NOTE: There is a mistake here in the route path
// 'api.movies' should be '/api/movies' to work properly
app.post('api.movies', (req, res) => {
    // Log the request body to the console
    // Currently, you are not using body-parser or express.json(),
    // so req.body will be undefined unless you add middleware
    console.log(req.body);

    // Send a response back to the client confirming receipt
    res.send('POST request to the movies endpoint');
});

// Start the server and listen on the specified port
// Once running, it will log the URL to the console
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});