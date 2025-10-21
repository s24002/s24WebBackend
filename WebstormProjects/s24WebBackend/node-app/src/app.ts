import http from "node:http"
import fs from "node:fs/promises"

const server = http.createServer(getFromClient)

server.listen(3210)
console.log('Server start!')

// ここまでメインプログラム==========

// createServer の処理
async function getFromClient(req: http.IncomingMessage, res: http.ServerResponse) {
    const data = await fs.readFile('./home.html', 'utf8')
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'})
    res.write(data)
    res.end()
}





