
// const request = require("request")

// const geocode = (adress, callback) => {

//     const geocodeURL = "https://api.maptiler.com/geocoding/" + adress + ".json?key=izUW0NiYZWWN1esVWzym";

//     request({ url: geocodeURL, json: true }, (error, response) => {

//         if (error) {
//             callback("unable to connect geocode service", undefined)
//         } else if (response.body.message) {
//             callback(response.body.message, undefined)
//         } else if (response.body.features.length === 0) {
//             callback("unable to find location", undefined)
//         } else {
//             callback(undefined, {
//                 longtitude: response.body.features[0].geometry.coordinates[0],
//                 latitude: response.body.features[0].geometry.coordinates[1]
//             })
//         }
//     })
// }

// module.exports = geocode;

//////////////////////////////////////////////

const request = require("request")

const geocode = (address, callback) => {
    const geocodeURL = "https://api.geoapify.com/v1/geocode/autocomplete?text=" + address + "&apiKey=27dead70286346ec93eb90a4f07df40a";
    request({ url : geocodeURL, json: true}, (error, response) => {
        if (error) {
            callback("UNABLE TO CONNECT GEOCODE SERVICE", undefined)
        }else if (response.body.error){
            callback(response.body.message, undefined)
        } else if (response.body.features.length === 0) {
            callback("UNABLE TO FIND LOCATION", undefined)
        }else {
            callback(undefined, {
                longtitude: response.body.features[0].geometry.coordinates[0],
                latitude: response.body.features[0].geometry.coordinates[1]
            })
        }
    })
}

module.exports = geocode;