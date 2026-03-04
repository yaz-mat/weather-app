// Express

// Crud operations 4 :
    
    // create => post

    // read => get

    // update => patch

    // delete => delete

//////////////////////////////////////////

// local host : 3000 , 5000   node

const express = require("express");
const app = express()

// const port = 3000

const port = process.env.PORT || 3000
// process.env.PORT => domain

// app.get("/", (req, res) => {
//     res.send("Hello World")
// })

app.get("/about", (req, res) => {
    res.send("About Page")
})

app.get("/prices", (req, res) => {
    res.send("Prices Page")
})

// app.get("/team", (req, res) => {
//     res.send("Team Page")
// })

// app.get("/products", (req, res) => {
//     res.send("Products Page")
// })

app.get("/page1", (req, res) => {
    res.send('<h2>My Name Is Yazan</h2> <button>click</button>')
})

app.get("/page2", (req, res) => {
    res.send({
        name: "Yazan",
        age: 21,
        city: "Gaza"
    })
})

app.get("/page3", (req, res) => {
    res.send({
        name: "Hassan",
        age: 30,
        city: "Amman"
    })
})

////////////////////////////////////////////////////////

// static path : 

// const path = require("path")  //core module

// console.log(__dirname)

// console.log(path.join(__dirname, "../public"))

const path = require("path")
const x = path.join(__dirname, "../public")
app.use(express.static(x))

//////////////////////////////////////////////////

// hbs 

app.set('view engine', 'hbs');  // to configure the templete engine

    const viewsDirectory = path.join(__dirname, "../temp1/views")
    app.set("views", viewsDirectory) // to change the default path of views folder

    ////////////////////////////////
    var hbs = require("hbs")

    const partialsPath = path.join(__dirname, "../temp1/partials")

    hbs.registerPartials(partialsPath)  // to read a folder other than views folder

    /////////////////////////////////

app.get("/" , (req, res) => {
    res.render("index", {
        title: "Home",
        desc: "This is Home Page"
    })
})

app.get("/service" , (req, res) => {
    res.render("service", {
        title: "Service",
        name: "Yazan",
        city: "Gaza",
        age: 21,
        img1: "images/img1.jpg"
    })
})

app.get("/team", (req, res) => {
    res.render("team", {
        title: "Team",
        name: "Ghada",
        city: "Cairo",
        age: 27,
        img1: "images/img2.jpg"
    })
})

///////////////////////////////////////////

app.get("/products", (req, res) => {
    console.log(req.query)
    console.log(req.query.model)

    res.send({
        product: "BMW 520 i",
    })
})

///////////////////////////////////////////
// task : 

    // app.get("/weather", (req, res) => {
    //     if (!req.query.address) {
    //         return res.send({error: "You must enter an address"})
    //     }
    //     res.send({
    //         location: req.query.address,
    //         forecast: "Cold",
    //     })
    // })

////////////////////////////////////////////////

    const geocode = require("./tools/geocode")
    const forecast = require("./tools/forecast")

    app.get('/weather', (req, res) => {
        if (!req.query.address) {
            return res.send({
                error: "You must provide Address"
            })
        }
        geocode(req.query.address, (error, data) => {
            if (error) {
                return res.send({error})
            }
            forecast(data.latitude, data.longtitude, (error, forecastData) => {
                if (error) {
                    return res.send({error})
                }
                res.send({
                    location: req.query.address,
                    forecast: forecastData,
                })
            })
        })
    })

///////////////////////////////////////////////



app.use((req, res) => {
    res.status(404).send("404 Page Not Found")
})
// لازم تنحط في الاخر






app.listen(port, () => {
    console.log("Server is running on port " + port)
})
