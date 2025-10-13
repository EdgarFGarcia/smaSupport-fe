import React, { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import { api } from "../api";
import { Record } from "../types";
import { List, ListItem, ListItemText, Typography, Chip } from "@mui/material";

export type RecordListHandle = {
  addRecord: (record: Record) => void;
};

export const RecordList = forwardRef<RecordListHandle>((_, ref) => {
  const [records, setRecords] = useState<Record[]>([]);

  const fetchRecords = async () => {
    const { data } = await api.getRecords();
    setRecords(Array.isArray(data) ? data : data.records || []);
  };

  useImperativeHandle(ref, () => ({
    addRecord: (record: Record) => setRecords((prev) => [record, ...prev]),
  }));

  useEffect(() => {
    fetchRecords();
  }, []);

  return (
    <div>
      <Typography variant="h6" gutterBottom>
        Records
      </Typography>
      <List>
        {records.map((r) => (
          <ListItem key={r.id} divider>
            <ListItemText
              primary={r.title}
              secondary={
                <Chip
                  label={r.priority.toUpperCase()}
                  color={
                    r.priority === "high"
                      ? "error"
                      : r.priority === "medium"
                      ? "warning"
                      : "success"
                  }
                  size="small"
                />
              }
            />
          </ListItem>
        ))}
      </List>
    </div>
  );
});
