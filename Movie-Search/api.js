import { TMDB_API_KEY, TMDB_BASE_URL, TMDB_IMAGE_BASE } from "./config.js";

export async function fetchFeaturedMovies() {
  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}`,
    );
    const data = await response.json();
    const movie = data.results[0];

    const heroBg = document.getElementById("hero-bg");
    const heroTitle = document.getElementById("hero-title");
    const heroOverview = document.getElementById("hero-overview");
    const heroPlayBtn = document.getElementById("hero-play-btn");

    heroTitle.textContent = movie.title;
    heroOverview.textContent = movie.overview;

    heroBg.src = `${TMDB_IMAGE_BASE}${movie.backdrop_path}`;

    heroBg.onload = () => {
      heroBg.classList.remove("opacity-0");
      heroBg.classList.add("opacity-90");
    };

    heroPlayBtn.dataset.movieId = movie.id;
  } catch (error) {
    console.error("Failed to fetch movie data from TMDB:", error);
  }
}

function createMovieCard(movie) {
  const posterUrl = movie.poster_path
    ? `${TMDB_IMAGE_BASE}${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Poster";

  return `
  <div movie-id = "${movie.id}" class="flex-none w-44 md:w-52 bg-white dark:bg-gray-800 border-gray-100 dark:border-white/5 cursor-pointer overflow-hidden">
    <div class="relative aspect-[2/3] overflow-hidden hover:scale-105 hover:shadow-2xl transition-all duration-300 group">
      <img 
          src="${posterUrl}" 
          alt="${movie.title}" 
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

      <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center">
        <button class="card-play-btn bg-brand text-white p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <i data-lucide="play" class="w-5 h-5 fill-current"></i>
        </button>
      </div>
    </div>

      <div class="p-3">
        <h4 class="font-bold text-sm text-gray-900 dark:text-white">${movie.title}</h4>
        <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
          <span>${movie.release_date ? movie.release_date.split("-")[0] : "N/A"}</span>
          <span class="flex items-center gap-1 font-semibold text-amber-400"> ★ ${movie.vote_average ? movie.vote_average.toFixed(1) : "NR"}</span>
        </div>
      </div>
  </div>
  `;
}

export async function loadMovies() {
  try {
    const popRes = await fetch(
      `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}`,
    );
    const popData = await popRes.json();

    const newReleases = document.getElementById("new-releases");

    newReleases.innerHTML = popData.results.map(createMovieCard).join("");

    const topRes = await fetch(
      `${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}`,
    );
    const topData = await topRes.json();

    const topRated = document.getElementById("top-rated");

    topRated.innerHTML = topData.results.map(createMovieCard).join("");
  } catch (error) {
    console.error("Error loading movie rows:", error);
  }
}

const searchInput = document.getElementById("search-input");
const searchResultsSection = document.getElementById("search-results-section");
const searchResultsGrid = document.getElementById("search-results-grid");
const closeSearchBtn = document.getElementById("close-search-btn");
const heroBanner = document.getElementById("hero-banner");

let debounceTimer;

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim();
  clearTimeout(debounceTimer);

  if (query.length < 2) {
    searchResultsSection.classList.add("hidden");
    heroBanner.classList.remove("hidden");
    return;
  }

  debounceTimer = setTimeout(() => {
    fetchSearchResults(query);
  }, 600);
});

async function fetchSearchResults(query) {
  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`,
    );

    const data = await res.json();

    if (data.results && data.results.length > 0) {
      heroBanner.classList.add("hidden");
      searchResultsSection.classList.remove("hidden");

      searchResultsGrid.innerHTML = data.results.map(createMovieCard).join("");
    } else {
      searchResultsSection.classList.remove("hidden");
      searchResultsGrid.innerHTML = `<p class="col-span-full text-gray-400">No movies found matching "${query}".</p>`;
    }
  } catch (err) {
    console.error("Search error:", err);
  }
}

closeSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchResultsSection.classList.add("hidden");
  heroBanner.classList.remove('hidden');
  if (movieSections) movieSections.classList.remove('hidden');
});

export async function playTrailer(movieId) {
  const modal = document.getElementById('trailer-modal');
  const container = document.getElementById('trailer-container');
  try {
    const res = await fetch(`${TMDB_BASE_URL}/movie/${movieId}/videos?api_key=${TMDB_API_KEY}`);
    const data = await res.json();
    const trailer = data.results.find(v => v.type === 'Trailer' && v.site === 'YouTube' && v.official) 
                  || data.results.find(v => v.type === 'Trailer' && v.site === 'YouTube');

    container.innerHTML = trailer
      ? `<iframe class="w-full h-full" src="https://www.youtube.com/embed/${trailer.key}?autoplay=1" frameborder="0" allowfullscreen></iframe>`
      : `<p class="text-white text-center">Trailer not available for this title.</p>`;
    modal.classList.remove('hidden');
  } catch (err) {
    console.error("Trailer fetch error:", err);
    container.innerHTML = `<p class="text-white text-center">Couldn't load trailer.</p>`;
    modal.classList.remove('hidden');
  }
}


