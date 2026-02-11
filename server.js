const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const DB = "database.json";

app.post('/jawab', (req, res) => {
    let data = JSON.parse(fs.readFileSync(DB));

    data.push({
        waktu: new Date().toLocaleString(),
        pesan: req.body.pesan
    });

    fs.writeFileSync(DB, JSON.stringify(data, null, 2));
    res.send({ status: "ok" });
});

app.get('/lihat', (req, res) => {
    let data = JSON.parse(fs.readFileSync(DB));
    res.send(data);
});

app.listen(3000, () => {
    console.log("Buka: http://localhost:3000");
});
