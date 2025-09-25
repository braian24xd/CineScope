import getMovies from "./data/getMovies.js"
import configURL from "./data/config.js"

addEventListener("DOMContentLoaded", async() => {

    const commingSection = document.querySelectorAll(".caroussel")
    const response = await getMovies(configURL.comming)

    response.results.forEach(commingMovie => {
        const movieCard = document.createElement("section")
        movieCard.classList.add("card__movie")
        movieCard.innerHTML = `
            <img class="card__movie--poster" src="https://image.tmdb.org/t/p/w200${commingMovie.poster_path}">
            <h4 class="card__movie--title">${commingMovie.title}</h4>
            <span>${commingMovie.vote_average}</span>
        `
        commingSection[0].append(movieCard)
    })
})