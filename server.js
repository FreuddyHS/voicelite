const { PeerServer } = require('peer');

const port = process.env.PORT || 9000;

const peerServer = PeerServer({
  port: port,
  path: '/voicelite',
  allow_discovery: false,
  proxied: true // Vital en Render para que el proxy HTTPS funcione bien
});

peerServer.on('connection', (client) => {
  console.log(`[CONECTADO] ${client.getId()}`);
});

peerServer.on('disconnect', (client) => {
  console.log(`[DESCONECTADO] ${client.getId()}`);
});

console.log(`PeerServer de VoiceLite corriendo en el puerto ${port} (path: /voicelite)`);
