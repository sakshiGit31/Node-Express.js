const express = require ('express')
const app  = express()

app.listen(3000, () => {
    console.log('Successfully Connected on port 3000.');
})

app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({extended: false})) 

app.get('/', (req, res) => {
    res.send("<h1>Welcome to Home Page</h1>")
})

// app.get('/about', (req, res) => {
//     res.send("<h1>About Page</h1>")
// })

app.get('/gallery', (req, res) => {
    res.send("<h1>Gallery Page</h1>")
})

// app.get('/about/user', (req, res) => {
//     res.send("<h1>User Page</h1>")
// })

app.get('/random.text', (req, res) => {
    res.send("<h1>Random Page</h1>")
})

// pass value through Route Parameters
app.get('/user/:userid', (req, res) => {
    res.send(req.params)
})

// app.get('/about/:id', (req, res) => {
//     res.send(req.params)
// })

app.get('/user/:userid/book/:bookid', (req, res) => {
    res.send("Book Id: " + req.params.userid)
})

app.get('/user/:userid/book/:bookid', (req, res) => {
    res.send(req.params)     // => localhost:3000/user/sakshi-22
})

app.get('/search', (req, res) => {
    res.send(req.query) // => localhost:3000/search?name=sakshi  // localhost:3000/search?name=sakshi&age=20&city=patna
})

app.get('/search', (req, res) => {
     const name = req.query.name;
     const age =  req.query.age;

     res.send(`Search results for Name : ${name}, Age : ${age}`)  //localhost:3000/search?name=sakshi&age=20&city=patna
})


app.get('/user', (req, res) => {    // '/user' => route name
    res.render('user')              // 'user' => file name
})

// app.get('/download', (req, res) => {
//    res.download('./files/SakshiBharti.Resume.pdf', 'Document.pdf') // Document.pdf => Rename of this SakshiBharti.Resume.pdf file to Document.pdf
// })

// app.get('/download', (req, res) => {
//     res.sendFile(__dirname + '/files/SakshiBharti.Resume.pdf')
// })
app.get('/end', (req, res) => {
    res.write('This is testing')
    res.end()
})

app.get('/error', (req, res) => {
    res.sendStatus(404)
})

app.get('/error', (req, res) => {
    res.status(200).send("Hello")
})

app.get('/check', (req, res) => {
    console.log(res.headersSent)  //false
    res.send("Hello")
    console.log(res.headersSent)  //true
})

// app.get('/check', (req, res) => {
//     res.set('custom-header', 'hello123')   // key : value
//     console.log(res.set('custom-header'))
//     res.send("Header Set")
// })


// app.post('/about', (req, res) => {
//     res.send(req.body)
// })

//  app.get('/about', (req, res) => {
//     res.send(req.hostname)
//  })

//  app.get('/about', (req, res) => {
//     res.send(req.ip)
//  })

//  app.get('/about', (req, res) => {
//     res.send(req.ips)
//  })

// app.get('/about', (req, res) => {
//     res.send(req.method)
// })

// app.get('/about', (req, res) => {
//     res.send(req.originalUrl)
// })

// app.get('/about', (req, res) => {
//     res.send(req.path)
// })

// app.get('/about', (req, res) => {
//     res.send(req.protocol)
// })

// app.get('/about', (req, res) => {
//     res.send(req.secure)
// })

// app.get('/about', (req, res) => {
//     res.send(req.route)
// })

// app.get('/about/:userid', (req, res) => {
//     res.send(req.route)
// })

// app.get('/about', (req, res) => {
//      res.send(req.headers)
//  })

// app.get('/about', (req, res) => {
//      res.send(req.headers.host)
//  })

// app.get('/about', (req, res) => {
//     res.send(req.get("Host"))
// })


// app.get('/about', (req, res) => {
//     res.send(req.get("Connection"))
// })

// app.get('/about', (req, res) => {
//     res.send(req.get("Accept"))
// })

// app.get('/about', (req, res) => {
//     if(req.accepts('html')){
//         res.send("<h1>Hello HTML</h1>")
//     } else if(req.accepts('json')){
//         res.send({ message: 'Hello JSON'})
//     } else if(req.accepts('xml')){
//         res.send("<message>Hello XML</message>")
//     } else{
//         res.send("Content type not supported.")
//     }
// })
 

// app.get('/about', (req, res) => {
//     if(req.is('application/json')){
//         res.send("Valid JSON Data")
//     }else if(req.is('text/html')){
//         res.send("HTML Data")
//     }else{
//         res.status(400).send("Unsupported Content-Type.")
//     }
// })

app.post('/about', (req, res) => {
    if(req.is('application/json')){
        res.send("Valid JSON Data")
    }else if(req.is('text/html')){
        res.send("HTML Data")
    }else{
        res.status(400).send("Unsupported Content-Type.")
    }
})