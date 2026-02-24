// ecosystem.config.js
module.exports = {
    apps: [{
        name: 'seraidi-backend',
        script: './server/app.js',
        instances: 'max',
        exec_mode: 'cluster',
        watch: false,
        env: {
            NODE_ENV: 'production',
            PORT: 5000
        },
        env_production: {
            NODE_ENV: 'production'
        }
    }]
};