// PM2 ecosystem config — process manager for Node.js
module.exports = {
  apps: [
    {
      name:         'cyber-connect',
      script:       'node_modules/.bin/next',
      args:         'start',
      cwd:          '/var/www/cyber-connect',
      instances:    'max',          // one per CPU core
      exec_mode:    'cluster',      // load-balanced cluster mode
      autorestart:  true,
      watch:        false,          // never watch in production
      max_memory_restart: '512M',

      env_production: {
        NODE_ENV: 'production',
        PORT:     3000,
      },

      // Logging
      out_file:   '/var/log/pm2/cyber-connect.out.log',
      error_file: '/var/log/pm2/cyber-connect.err.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',

      // Graceful shutdown
      kill_timeout:  5000,
      listen_timeout: 10000,
      shutdown_with_message: true,
    },
  ],
};
