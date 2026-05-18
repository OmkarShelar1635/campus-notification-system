import { logger } from "./logger";

export const requestLogger = (
  apiName: string,
  requestData?: unknown
) => {
  logger.info(
    `API Request → ${apiName}`,
    requestData
  );
};