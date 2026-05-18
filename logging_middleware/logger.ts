export const logger = {
  info: (
    message: string,
    data?: unknown
  ) => {
    process.stdout.write(
      `[INFO] ${message} ${JSON.stringify(data)}\n`
    );
  },

  error: (
    message: string,
    error?: unknown
  ) => {
    process.stderr.write(
      `[ERROR] ${message} ${JSON.stringify(error)}\n`
    );
  },
};