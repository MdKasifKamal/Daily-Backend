/* 
 - server ko start krna
 */

const app = require("./src/server")


app.listen(3000, () => {
    console.log("server is running on port 3000")
})