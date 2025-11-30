module.exports = {
  networks: {
    development: {
      host: "127.0.0.1", // Localhost (Ganache)
      port: 7545,        // Ganache default port
      network_id: "5777",   // Match any network
    },
  },

  compilers: {
    solc: {
      version: "0.8.21",
    },
  },
};
