import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";

import NotificationCard from "../components/NotificationCard";
import NotificationFilter from "../components/NotificationFilter";
import { fetchNotifications } from "../services/notificationService";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("");
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    async function loadData() {
      const data = await fetchNotifications(
        limit,
        1,
        filter
      );

      setNotifications(data);
    }

    loadData();
  }, [filter, limit]);

  return (
    <Container sx={{ mt: 3 }}>
      <Typography variant="h4" gutterBottom>
        All Notifications
      </Typography>

      <NotificationFilter
        filter={filter}
        setFilter={setFilter}
      />

      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Limit</InputLabel>

        <Select
          value={limit}
          label="Limit"
          onChange={(e) =>
            setLimit(e.target.value)
          }
        >
          <MenuItem value={5}>5</MenuItem>
          <MenuItem value={10}>10</MenuItem>
          <MenuItem value={20}>20</MenuItem>
        </Select>
      </FormControl>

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

export default AllNotifications;