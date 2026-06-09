import { AppBar, Toolbar, Button } from "@mui/material";

function Navbar({ setPage }) {
  return (
    <AppBar position="static">
      <Toolbar>

        <Button
          color="inherit"
          onClick={() => setPage("all")}
        >
          All Notifications
        </Button>

        <Button
          color="inherit"
          onClick={() => setPage("priority")}
        >
          Priority Inbox
        </Button>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;