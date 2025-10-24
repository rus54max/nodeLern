const path = require("path")
console.log(path.join(__dirname, "nextFolder", "далее"))
console.log(__filename)
console.log(path.parse(__filename))

console.log(process.argv)

console.log(process.pid)
console.log(process.env.APPDATA)
console.log(process.env.PORT)

process.exit()