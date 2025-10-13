import React, { useState } from "react";
import { api } from "../api";
import { Record } from "../types";
import { Box, Button, MenuItem, TextField } from "@mui/material";

export const RecordForm = ({ onCreated }: { onCreated: (record: Record) => void }) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("low");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data } = await api.createRecord({ title, priority });
    setTitle("");
    setPriority("low");
    onCreated(data);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} display="flex" gap={2}>
      <TextField
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        fullWidth
      />
      <TextField
        select
        label="Priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        sx={{ width: 120 }}
      >
        <MenuItem value="low">Low</MenuItem>
        <MenuItem value="medium">Medium</MenuItem>
        <MenuItem value="high">High</MenuItem>
      </TextField>
      <Button variant="contained" color="primary" type="submit">
        Add
      </Button>
    </Box>
  );
};
