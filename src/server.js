import connectDB from "./configs/db.config.js";
import app from "./app.js";
import dotenv from "dotenv";
import "./endPoints/user.endpoint.js";

dotenv.config({
    path:'./.'
})

connectDB()
    .then(() => {
        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server listening on http://localhost:${process.env.PORT || 8000}`);
        })
    })
    .catch()