export const warn = (condition, message: string, ...extra) => {
  if (process.env.NODE_ENV !== 'production' && console) {
    if (condition) {
      return console.error(
        `[@meow-kit/web-react]: ${message}`,
        extra ? { detail: extra } : undefined,
      );
    }
  }
};
