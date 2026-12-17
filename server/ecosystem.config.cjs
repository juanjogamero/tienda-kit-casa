// PM2: pm2 start ecosystem.config.cjs && pm2 save
module.exports = {
  apps: [
    {
      name: "taller-pagos",
      script: "src/index.js",
      cwd: __dirname,
      node_args: "--env-file=.env",
      instances: 1, // un solo proceso: los pedidos se guardan en un fichero
      max_memory_restart: "200M",
      time: true,
    },
  ],
};
