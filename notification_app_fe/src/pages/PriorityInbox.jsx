import { useEffect, useState } from "react";
import {
  Container,
  Typography,
} from "@mui/material";

import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../services/notificationService";
import { getTopNotifications } from "../utils/priorityUtils";

function PriorityInbox() {
  const [notifications, setNotifications] =
    useState([]);

  useEffect(() => {
    async function loadData() {
      const data =
        await fetchNotifications(50);

      const top =
        getTopNotifications(data);

      setNotifications(top);
    }

    loadData();
  }, []);

  return (
    <Container sx={{ mt: 3 }}>
      <Typography
        variant="h4"
        gutterBottom
      >
        Priority Inbox
      </Typography>

      {notifications.map((item) => (
        <NotificationCard
          key={item.ID}
          notification={item}
          viewed={false}
        />
      ))}
    </Container>
  );
}

export default PriorityInbox;