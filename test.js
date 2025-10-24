// const process = require('process')
const crypto = require('crypto')
const start = Date.now()

console.log(process.pid)

crypto.pbkdf2('qwerty', '5', 1000000, 64, 'sha512', () => {
    console.log('end', Date.now() - start)
})

