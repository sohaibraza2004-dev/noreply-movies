// Movie Database (you can add more)
const movies = [
    {
        title: "Avengers: Endgame",
        year: "2019",
        img: "https://via.placeholder.com/300x400/1a0000/ff0000?text=Avengers",
        trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
    },
    {
        title: "The Dark Knight",
        year: "2008",
        img: "https://via.placeholder.com/300x400/1a0000/ff0000?text=Dark+Knight",
        trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
        title: "Inception",
        year: "2010",
        img: "https://via.placeholder.com/300x400/1a0000/ff0000?text=Inception",
        trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
        title: "Interstellar",
        year: "2014",
        img: "https://via.placeholder.com/300x400/1a0000/ff0000?text=Interstellar",
        trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    {
        title: "John Wick",
        year: "2014",
        img: "https://via.placeholder.com/300x400/1a0000/ff0000?text=John+Wick",
        trailer: "https://www.youtube.com/embed/C0BMx-qxsP4"
    },
    {
        title: "Fight Club",
        year: "1999",
        img: "https://via.placeholder.com/300x400/1a0000/ff0000?text=Fight+Club",
        trailer: "https://www.youtube.com/embed/qtRKdVHc-cE"
    },
    {
    title: "Special 26",
    year: "2013",
    img: "https://via.placeholder.com/300x400/1a0000/ff0000?text=Special+26",
    trailer: "https://www.youtube.com/embed/QI7nGLrHu4g"
}
];

const movieGrid = document.getElementById('movieGrid');
const searchBar = document.getElementById('searchBar');
const trailerPopup = document.getElementById('trailerPopup');
const trailerFrame = document.getElementById('trailerFrame');
const closeBtn = document.querySelector('.close-btn');

// Display movies
function displayMovies(moviesArray) {
    movieGrid.innerHTML = '';
    moviesArray.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${movie.img}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p>${movie.year}</p>
        `;
        card.addEventListener('click', () => openTrailer(movie.trailer));
        movieGrid.appendChild(card);
    });
}

// Search filter
searchBar.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = movies.filter(movie => 
        movie.title.toLowerCase().includes(searchTerm)
    );
    displayMovies(filtered);
});

// Open trailer popup
function openTrailer(url) {
    trailerFrame.src = url;
    trailerPopup.style.display = 'flex';
}

// Close popup
closeBtn.addEventListener('click', () => {
    trailerFrame.src = '';
    trailerPopup.style.display = 'none';
});

// Close popup when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === trailerPopup) {
        trailerFrame.src = '';
        trailerPopup.style.display = 'none';
    }
});

// Load all movies on page load
displayMovies(movies);
