import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box
} from "@mui/material";

function NotificationCard({ notification, viewed }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h6">
            {notification.Type}
          </Typography>

          <Chip
            label={viewed ? "Viewed" : "New"}
            color={viewed ? "success" : "primary"}
          />
        </Box>

        <Typography sx={{ mt: 1 }}>
          {notification.Message}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1 }}
        >
          {notification.Timestamp}
        </Typography>

      </CardContent>
    </Card>
  );
}

export default NotificationCard;