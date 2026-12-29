/**
 * - server ko start krna
 * - database se connect krna
 */

const app = require('./src/app');
const mongoose = require("mongoose")

function connectToDb() {
    mongoose.connect("mongodb+srv://Kasif:94NND4oyOPv8oy7P@cluster0.kecoovb.mongodb.net/da-6")
        .then(() => {
            console.log("Connected to Database")
        })
}

connectToDb()

app.listen(3000, () => {
    console.log("server is running on port 3000")
})
