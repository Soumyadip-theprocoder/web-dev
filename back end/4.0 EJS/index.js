import express from "express";
import ejs from "ejs";

const app = express();
const port = 3000;

app.get("/", (req, res) => {

    const day= new Date();

    if(day.getDay() == 0 || day.getDay() == 6)
    res.render("index.ejs", { day : "Hey! It's the weekend, it's time to have fun!" });

    else
    res.render("index.ejs", { day : "Hey! It's a weekday, it's time to work hard!" });
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});
