module.exports = {
  apps: [
    {
      name: 'direcblok-api',
      script: 'bun',
      args: 'run src/index.ts',
      cwd: './apps/api',
      env: {
        API_PORT: 3005,
        DIRECTUS_URL: 'http://localhost:8156',
      },
    },
    {
      name: 'direcblok-web',
      script: 'npx',
      args: 'vite --port 3004',
      cwd: './apps/web',
    },
  ],
};
