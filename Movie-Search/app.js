import { playTrailer } from "./api.js"
import { fetchFeaturedMovies, loadMovies } from "./api.js";

lucide.createIcons();

const themeToggleBtn = document.getElementById('theme-toggle');
const toggleDot = document.getElementById('toggle-dot');

function setTheme(isDark) {
  if(isDark) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme','dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme' , 'light');
  }
} 

const savedTheme = localStorage.getItem('theme');
if(savedTheme == 'dark') {
  setTheme(true);
} else if ( savedTheme == 'light') {
  setTheme(false);
} else {
  const prefersDark = window.matchMedia('(prefers-color-schema: dark)').matches;
  setTheme(prefersDark);
}

themeToggleBtn.addEventListener('click', () => {
  const isCurrentlyDark = document.documentElement.classList.contains('dark');
  setTheme(!isCurrentlyDark)
});


document.addEventListener('DOMContentLoaded', () => {
  fetchFeaturedMovies();
  loadMovies();
});

document.getElementById('hero-play-btn').addEventListener('click', (e) => {
  playTrailer(e.currentTarget.dataset.movieId);
});

document.getElementById('close-trailer-btn').addEventListener('click', () => {
  document.getElementById('trailer-modal').classList.add('hidden');
  document.getElementById('trailer-container').innerHTML = '';
});

document.addEventListener('click', (e) => {
 const card = e.target.closest('[movie-id]');
  if (card) {
  playTrailer(card.getAttribute('movie-id'));
}
});