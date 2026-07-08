const http = require('http');

const PORT = 8080;

const server = http.createServer((req, res) => {
  if (req.url !== '/') {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ erro: 'Rota não encontrada' }));
    return;
  }

  let corpo = '';
  req.on('data', (chunk) => {
    corpo += chunk;
  });

  req.on('end', () => {
    console.log(`[${new Date().toISOString()}] ${req.method} /`);
    if (corpo) {
      console.log('Mensagem recebida:', corpo);
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
  });
});

server.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
