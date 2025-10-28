const os = require('os')
const cluster = require('cluster')

console.log(os.platform())
console.log(os.arch())
console.log(os.cpus().length)
const cpus = os.cpus()

if(cluster.isPrimapy)
{
    for(let x = 0; x<cpus.length - 2; x++)
    {
        cluster.fork()
    }
    cluster.on('exit', (worker) => {
        console.log('Worker pid ${worker.process.pid} dead')
        cluster.fork()
    })
}
else
{
    console.log('Worker pid ${process.pid}')

    setInterval(() => {
            console.log('pid ${process.pid}')
        }, 5000);
    
}


console.log(process.pid)