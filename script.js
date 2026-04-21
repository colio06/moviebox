const API_KEY = "YOUR_TMDB_KEY";
const IMG_PATH = "https://image.tmdb.org/t/p/w500";

const state = {
  movies: [],
  selectedActors: [],
  page: 1,
  query: ""
};

const movieGrid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchInput");
const feedGrid = document.getElementById("feedGrid");

/* ---------------- FETCH MOVIES ---------------- */

async function fetchMovies(url) {
  const res = await fetch(url);
  const data = await res.json();
  state.movies = data.results;
  renderMovies();
}

/* default load */
fetchMovies(`https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`);

/* ---------------- RENDER MOVIES ---------------- */

function renderMovies() {
  movieGrid.innerHTML = "";

  state.movies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${IMG_PATH + movie.poster_path}" />
      <h3>${movie.title}</h3>
      <p>⭐ ${movie.vote_average}</p>

      <p class="summary">
        <span class="short">
          ${movie.overview.slice(0, 80)}...
        </span>
        <span class="full hidden">
          ${movie.overview}
        </span>
      </p>

      <button class="toggle">See More</button>
    `;

    /* toggle summary */
    const btn = card.querySelector(".toggle");
    const full = card.querySelector(".full");
    const short = card.querySelector(".short");

    btn.addEventListener("click", () => {
      full.classList.toggle("hidden");
      short.classList.toggle("hidden");
      btn.textContent = full.classList.contains("hidden") ? "See More" : "See Less";
    });

    movieGrid.appendChild(card);
  });
}

/* ---------------- SEARCH (DEBOUNCED) ---------------- */

let timeout;

searchInput.addEventListener("input", (e) => {
  clearTimeout(timeout);

  timeout = setTimeout(() => {
    const query = e.target.value;

    if (!query) {
      fetchMovies(`https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`);
      return;
    }

    fetchMovies(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`);
  }, 400);
});

/* ---------------- FEEDS ---------------- */

const actors = [
  "Leonardo DiCaprio", "Scarlett Johansson", "Brad Pitt",
  "Zendaya", "Tom Cruise", "Emma Stone",
  "Ryan Reynolds", "Margot Robbie", "Keanu Reeves",
  "Gal Gadot", "Will Smith", "Anne Hathaway",
  "Chris Hemsworth", "Florence Pugh", "Viola Davis",
  "Robert Downey Jr.", "Timothée Chalamet", "Angelina Jolie",
  "Michael B. Jordan", "Jennifer Lawrence"
];

function renderFeeds() {
  actors.forEach(actor => {
    const btn = document.createElement("button");
    btn.textContent = actor;

    btn.addEventListener("click", () => {
      btn.classList.toggle("active");

      if (state.selectedActors.includes(actor)) {
        state.selectedActors = state.selectedActors.filter(a => a !== actor);
      } else {
        state.selectedActors.push(actor);
      }

      console.log(state.selectedActors);
    });

    feedGrid.appendChild(btn);
  });
}

renderFeeds();