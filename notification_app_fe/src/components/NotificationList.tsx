import NotificationCard from "./NotificationCard";

import { Notification } from "@/types/notification";

interface Props {
  notifications: Notification[];
}

const NotificationList = ({
  notifications,
}: Props) => {
  return (
    <>
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.ID}
          notification={notification}
        />
      ))}
    </>
  );
};

export default NotificationList;