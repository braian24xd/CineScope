import getMovies from './data/getMovies.js'
import configURL from './data/config.js'

addEventListener("DOMContentLoaded", async () => {

    const trendingSection = document.querySelectorAll(".caroussel")
    const response = await getMovies(configURL.popular)

    response.results.forEach(popularMovie => {
        const movieCard = document.createElement("article")
        movieCard.classList.add("card__movie")
        movieCard.innerHTML = `
            <img class="card__movie--poster" src="https://image.tmdb.org/t/p/w200${popularMovie.poster_path}">
            <h4 class="card__movie--title">${popularMovie.title}</h4>
            <span>${popularMovie.vote_average}</span>
        `
        trendingSection[1].append(movieCard)
    })

})