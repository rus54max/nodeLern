const p = (ms) => new Promise(resolve => setTimeout(() => resolve(), ms))

p(3000).then(() => console.log("succes"))