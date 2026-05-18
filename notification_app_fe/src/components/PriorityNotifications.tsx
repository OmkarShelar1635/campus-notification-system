import {
  Typography,
  Paper,
} from "@mui/material";

import { Notification } from "@/types/notification";

import { sortNotifications } from "@/utils/prioritySort";

interface Props {
  notifications: Notification[];
}

const PriorityNotifications = ({
  notifications,
}: Props) => {
  const topNotifications =
    sortNotifications(notifications).slice(
      0,
      10
    );

  return (
    <Paper sx={{ p: 3, mb: 4 }}>
      <Typography
        variant="h5"
        sx={{ mb: 2 }}
      >
        Top Notifications
      </Typography>

      {topNotifications.map((n) => (
        <Typography
          key={n.ID}
          sx={{ mb: 1 }}
        >
          • {n.Message}
        </Typography>
      ))}
    </Paper>
  );
};

export default PriorityNotifications;