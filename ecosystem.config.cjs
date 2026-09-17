const path = require("node:path");

require("dotenv").config({ path: path.join(__dirname, ".env") });

const appName = "erfanetoon";

module.exports = {
    apps: [
        {
            name: appName,
            cwd: __dirname,
            script: "node_modules/next/dist/bin/next",
            args: `start -p ${5001}`,
            exec_mode: "fork",
            instances: 1,
            autorestart: true,
            max_restarts: 10,
            restart_delay: 3_000,
            min_uptime: "5s",
            kill_timeout: 10_000,
            listen_timeout: 15_000,
            env: {
                NODE_ENV: "production",
                ...process.env,
            },
            time: true,
            merge_logs: true,
            watch: false,
        },
    ],
};
