const express = require('express');

const app = express();

app.get('/', async (req, res) => {
    res.send("server running")
}

)

app.listen(8080, () => {
    console.log("server running")
})


