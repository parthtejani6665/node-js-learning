import { createServer } from 'http';

const server = createServer((req, res) => {
    res.write("Hello from sarvadhi interrns.");
    res.end();
});

server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});

