import configURL from "./data/config.js"
import getMovies from "./data/getMovies.js"

addEventListener("DOMContentLoaded", async () => {

    const bannerMovie = document.querySelector(".banner")
    const bannerMovieTitle = document.querySelector(".banner__title")
    const response = await getMovies(configURL.comming)

    const movie = response.results[0]

    bannerMovie.style.backgroundImage = `url(https://image.tmdb.org/t/p/original${movie.poster_path})`
    bannerMovieTitle.textContent = movie.title
    console.log(movie.title)

})