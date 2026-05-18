import { logger } from "./logger";

export const apiLogger = (
  apiName: string,
  response?: unknown
) => {
  logger.info(
    `API Response → ${apiName}`,
    response
  );
};