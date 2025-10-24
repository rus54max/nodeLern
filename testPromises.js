// const p = (ms) => new Promise(resolve => setTimeout(() => resolve(), ms))
// p(3000).then(() => console.log("succes"))

console.log("345325")
const p = new Promise((resolve, reject) => {
    console.log("start")
    setTimeout(() => {
        console.log("timeout 2 sec")
        resolve(2)
    }, 2000);
}).then((number) => {
    return new Promise((resolve, reject) =>{
        console.log("one then" + number)
        resolve(number + 10)
    })
}).then((number1) => {
    console.log("two then" + number1)
    return number1 + 100;
}).then(number2 => {
    console.log(number2)
    console.log(c)
}).catch((err) => {
    console.log("error " + err)
})
