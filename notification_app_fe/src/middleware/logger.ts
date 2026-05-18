export const logger = {
  info: (
    message: string,
    data?: unknown
  ) => {
    if (typeof window === "undefined") {
      process.stdout.write(
        `[INFO] ${message} ${JSON.stringify(data)}\n`
      );
    } else {
      console.info(message, data);
    }
  },

  error: (
    message: string,
    error?: unknown
  ) => {
    if (typeof window === "undefined") {
      process.stderr.write(
        `[ERROR] ${message} ${JSON.stringify(error)}\n`
      );
    } else {
      console.error(message, error);
    }
  },
};