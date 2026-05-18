import {
  Card,
  CardContent,
  Typography,
  Chip,
} from "@mui/material";

import { Notification } from "@/types/notification";

interface Props {
  notification: Notification;
}

const NotificationCard = ({
  notification,
}: Props) => {
  const getColor = () => {
    switch (notification.Type) {
      case "Placement":
        return "success";

      case "Result":
        return "primary";

      default:
        return "warning";
    }
  };

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">
          {notification.Message}
        </Typography>

        <Chip
          label={notification.Type}
          color={getColor()}
          sx={{ mt: 1 }}
        />

        <Typography sx={{ mt: 1 }}>
          {new Date(
            notification.Timestamp
          ).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;