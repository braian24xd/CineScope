import urlModel from "./urlModel.js"

const getMovies = async (category) => {

    const url = urlModel(category)

    const request = await fetch(url.toString())
    if (!request.ok) {
        throw new Error(`TMDB error: ${request.status} ${request.statusText}`)
    }

    const response = await request.json()
    return response
}

export default getMovies