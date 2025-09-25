import configURL from "./data/config.js"
import getMovies from "./data/getMovies.js"

addEventListener("DOMContentLoaded", async () => {

    const topRatedSection = document.querySelectorAll(".caroussel")
    const response = await getMovies(configURL.topRated)

    response.results.forEach(topRatedMovie => {
        const movieCard = document.createElement("section")
        movieCard.classList.add("card__movie")
        movieCard.innerHTML = `
            <img class="card__movie--poster" src="https://image.tmdb.org/t/p/w200${topRatedMovie.poster_path}">
            <h4 class="card__movie--title">${topRatedMovie.title}</h4>
            <span>${topRatedMovie.vote_average}</span>
        `
        topRatedSection[2].append(movieCard)
    })
})