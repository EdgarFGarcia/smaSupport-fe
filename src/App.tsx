import React, { useRef, useState } from "react";
import { Container, Typography, Box, Paper } from "@mui/material";
import { LoginForm } from "./components/LoginForm";
import { RecordForm } from "./components/RecordForm";
import { RecordList, RecordListHandle } from "./components/RecordList";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const listRef = useRef<RecordListHandle>(null);

  if (!loggedIn) return <LoginForm onLogin={() => setLoggedIn(true)} />;

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Dashboard
        </Typography>
        <Box mb={3}>
          <RecordForm onCreated={(record) => listRef.current?.addRecord(record)} />
        </Box>
        <RecordList ref={listRef} />
      </Paper>
    </Container>
  );
}
