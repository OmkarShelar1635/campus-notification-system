import axios from "axios";

import { logger } from "@/middleware/logger";

const api = axios.create({
  baseURL: "/api",
});

export const fetchNotifications = async (
  page: number,
  limit: number,
  type?: string
) => {
  try {
    logger.info("Fetching notifications");

    const params: any = {
      page,
      limit,
    };

    if (type && type !== "All") {
      params.notification_type = type;
    }

    const response = await api.get(
      "/notifications",
      {
        params,
      }
    );

    logger.info(
      "Notifications fetched successfully"
    );

    return response.data;
  } catch (error) {
    logger.error("API Error", error);

    throw error;
  }
};