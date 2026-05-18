import { Notification } from "@/types/notification";

const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export const sortNotifications = (
  notifications: Notification[]
) => {
  return [...notifications].sort((a, b) => {
    if (
      priorityMap[b.Type] !== priorityMap[a.Type]
    ) {
      return (
        priorityMap[b.Type] -
        priorityMap[a.Type]
      );
    }

    return (
      new Date(b.Timestamp).getTime() -
      new Date(a.Timestamp).getTime()
    );
  });
};