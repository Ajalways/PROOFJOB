const { createServer } = require('./node_modules/vite');

async function startServer() {
  const server = await createServer({
    root: process.cwd(),
    server: {
      port: 3000,
      host: true
    }
  });
  
  await server.listen();
  server.printUrls();
}

startServer().catch(console.error);
