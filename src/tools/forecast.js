
// const request = require("request")

// const forecast = (latitude, longtitude, callback) => {

//     const url = "http://api.weatherapi.com/v1/current.json?key=31a298815f204c899a2220753262202&q=" + latitude + "," + longtitude + "&aqi=no";

//     request({ url, json: true }, (error, response) => {

//         // console.log(response.body.location.name);
//         // console.log(response.body.current.weather_descriptions[0]);

//         if (error) {
//             callback("ERROR HAS OCCURED", undefined);
//         } else if (response.body.error) {
//             callback(response.body.error.message, undefined);
//         } else {
//             callback(undefined, response.body.location.name + " it is " + response.body.current.condition.text + " and temp is : " + response.body.current.temp_c + " degree celsius");
//         }
//     })
// }

// module.exports = forecast;

/////////////////////////////////////////

const request = require("request")

const forecast = (latitude, longtitude, callback) => {
    const url = "http://api.weatherapi.com/v1/current.json?key=31a298815f204c899a2220753262202&q=" + latitude + "," + longtitude + "&aqi=no";

    request({ url, json: true}, (error, response) => {
        if (error) {
            callback("ERROR HAS OCCURED", undefined)
        }else if (response.body.error) {
            callback(response.body.error.message, undefined)
        }else {
            callback(undefined, response.body.location.name + " it is " + response.body.current.condition.text 
                + " and temp is : " + response.body.current.temp_c + " degree celsius")
        }
    })
}

module.exports = forecast