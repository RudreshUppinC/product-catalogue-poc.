"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const env_1 = require("./config/env");
const app = (0, app_1.createApp)();
const server = app.listen(env_1.env.PORT, () => {
    console.info(`Server listening on port ${env_1.env.PORT} (env=${env_1.env.NODE_ENV}, emailProvider=${env_1.env.EMAIL_PROVIDER})`);
});
function shutdown(signal) {
    console.info(`Received ${signal}, shutting down gracefully...`);
    server.close((err) => {
        if (err) {
            console.error('Error during server shutdown:', err);
            process.exit(1);
        }
        process.exit(0);
    });
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
//# sourceMappingURL=server.js.map