import {
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "@mui/material";

function NotificationFilter({
  filter,
  setFilter
}) {
  return (
    <FormControl
      fullWidth
      sx={{ mb: 2 }}
    >
      <InputLabel>
        Notification Type
      </InputLabel>

      <Select
        value={filter}
        label="Notification Type"
        onChange={(e) =>
          setFilter(e.target.value)
        }
      >
        <MenuItem value="">
          All
        </MenuItem>

        <MenuItem value="Event">
          Event
        </MenuItem>

        <MenuItem value="Result">
          Result
        </MenuItem>

        <MenuItem value="Placement">
          Placement
        </MenuItem>

      </Select>
    </FormControl>
  );
}

export default NotificationFilter;