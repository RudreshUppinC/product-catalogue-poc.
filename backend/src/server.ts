import { createApp } from './app';
import { env } from './config/env';

const app = createApp();

const server = app.listen(env.PORT, () => {
  console.info(
    `Server listening on port ${env.PORT} (env=${env.NODE_ENV}, emailProvider=${env.EMAIL_PROVIDER})`,
  );
});

function shutdown(signal: string): void {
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
