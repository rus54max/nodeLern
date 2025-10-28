// const p = (ms) => new Promise(resolve => setTimeout(() => resolve(), ms))
// p(3000).then(() => console.log("succes"))

// console.log("345325")
// const p = new Promise((resolve, reject) => {
//     console.log("start")
//     setTimeout(() => {
//         console.log("timeout 2 sec")
//         resolve(2)
//     }, 2000);
// }).then((number) => {
//     return new Promise((resolve, reject) =>{
//         console.log("one then" + number)
//         resolve(number + 10)
//     })
// }).then((number1) => {
//     console.log("two then" + number1)
//     return number1 + 100;
// }).then(number2 => {
//     console.log(number2)
//     console.log(c)
// }).catch((err) => {
//     console.log("error " + err)
// })

const { rejects } = require("assert")
const fs = require("fs")
const path = require("path")

const writeFileAsync = async (pathh, data) => {
    return new Promise((resolve, reject) => {
    fs.writeFile(pathh, data, (err) => {
        if(err){
            return reject(err.message)
        }
        resolve()
    })
})}

const appendFileAsync = async (pathh, data) => {
    return new Promise((resolve, reject) => {
    fs.appendFile(pathh, data, (err) => {
        if(err){
            return reject(err.message)
        }
        resolve()
    })
})}

const readFileAsync = async (pathh) => {
    return new Promise((resolve, reject) => {
    fs.readFile(pathh, {encoding: 'utf-8'}, (err, data) => {
        if(err){
            return reject(err.message)
        }
        resolve(data)
    })
})}

const rmFileAsync = async (pathh) => {
    return new Promise((resolve, rejects) => {
        fs.rm(pathh, (err) => {
            if(err)
                rejects(err)
            resolve()
        })
    })}

const pathStr = path.resolve(__dirname, 'text.txt')
writeFileAsync(pathStr, 'afafafa')
    .then(() => appendFileAsync(pathStr, '111'))
    .then(() => appendFileAsync(pathStr, '222'))
    .then(() => appendFileAsync(pathStr, '333'))
    .then(() => readFileAsync(pathStr))
    .then(text => console.log(text))
    .then(() => rmFileAsync(pathStr))
    .then(() => console.log('file remove'))
    .catch((err) => console.log(err))
// rmFileAsync(pathStr)
// .then(() => console.log("file remove"))
// .catch(err => console.log(err))