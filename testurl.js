const path = require("path")
const url = "http://google.com/market/to/fff?id=2342"
const urlobj = new URL(url)
console.log(urlobj)
console.log(urlobj.pathname.split('/'))