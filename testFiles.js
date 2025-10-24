const fs = require("fs")
const path = require("path")

console.log("start")

//fs.mkdirSync(path.resolve(__dirname, "dir1", "dir2", "dir3"), {recursive: true})
// fs.rmdirSync(path.resolve(__dirname, "dir2"))
// fs.mkdir(path.resolve(__dirname, "dir2"), (err) => {
//     if(err)
//         console.log(err)
//     else
//         console.log("create folder")

// })

//fs.writeFileSync(path.resolve(__dirname, "text1.txt"), "Hello world")
fs.appendFile(path.resolve(__dirname, "text1.txt"), "Hello world")

console.log("end")
