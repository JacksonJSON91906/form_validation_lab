const movies = [
  { title: "Inception", genre: "Science Fiction", year: 2010 },
  { title: "The Dark Knight", genre: "Action", year: 2008 },
  { title: "Titanic", genre: "Romance", year: 1997 },
  { title: "Get Out", genre: "Horror", year: 2017 },
  { title: "The Notebook", genre: "Romance", year: 2004 },
  { title: "Avengers", genre: "Action", year: 2012 },
  { title: "Parasite", genre: "Drama", year: 2019 },
  { title: "Joker", genre: "Drama", year: 2019 },
  { title: "Interstellar", genre: "Science Fiction", year: 2014 },
  { title: "Scream", genre: "Horror", year: 1996 }
];

const tableBody = document.querySelector("#movieTable tbody");
const form = document.getElementById("movieForm");

function renderMovies() {
  tableBody.innerHTML = "";

  movies.forEach(movie => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${movie.title}</td>
      <td>${movie.genre}</td>
      <td>${movie.year}</td>
    `;

    tableBody.appendChild(row);
  });
}

renderMovies();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const titleInput = document.getElementById("title");
  const genreInput = document.getElementById("genre");
  const yearInput = document.getElementById("year");

  const title = titleInput.value.trim();
  const genre = genreInput.value;
  const year = yearInput.value;

  let isValid = true;

  // Clear errors
  document.getElementById("titleError").textContent = "";
  document.getElementById("genreError").textContent = "";
  document.getElementById("yearError").textContent = "";

  // Title validation
  if (title.length < 2) {
    document.getElementById("titleError").textContent =
      "Title must be at least 2 characters.";
    isValid = false;
  } else if (title.length > 50) {
    document.getElementById("titleError").textContent =
      "Title cannot exceed 50 characters.";
    isValid = false;
  }

  if (!genre) {
    document.getElementById("genreError").textContent =
      "Please select a genre.";
    isValid = false;
  }

  if (!year) {
    document.getElementById("yearError").textContent =
      "Year is required.";
    isValid = false;
  } else if (year < 1888 || year > 2026) {
    document.getElementById("yearError").textContent =
      "Year must be between 1888 and 2026.";
    isValid = false;
  }

  if (!isValid) return;

  movies.unshift({
    title,
    genre,
    year: Number(year)
  });

  renderMovies();
  form.reset();
});