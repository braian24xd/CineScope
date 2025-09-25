import configURL from "./config.js"

const urlModel = (endpoint) => {
    const url = new URL(`${configURL.base}/${endpoint}`)
    url.searchParams.set('api_key', configURL.apiKey)
    url.searchParams.set('languaje', 'es-ES')

    return url
}

export default urlModel