"use client";

import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Pagination,
} from "@mui/material";

import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import FilterBar from "@/components/FilterBar";
import NotificationList from "@/components/NotificationList";
import PriorityNotifications from "@/components/PriorityNotifications";

import { fetchNotifications } from "@/services/api";

import { Notification } from "@/types/notification";

export default function Home() {
  const [notifications, setNotifications] =
    useState<Notification[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [page, setPage] = useState(1);

  const [filter, setFilter] =
    useState("All");

  const loadNotifications = async () => {
    try {
      setLoading(true);

      const data =
        await fetchNotifications(
          page,
          10,
          filter
        );

      setNotifications(data.notifications || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, [page, filter]);

  return (
    <>
      <Navbar />

      <Container sx={{ mt: 4 }}>
        <PriorityNotifications
          notifications={notifications}
        />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />

        <Typography
          variant="h5"
          sx={{ mb: 2 }}
        >
          All Notifications
        </Typography>

        {loading ? (
          <Loader />
        ) : (
          <NotificationList
            notifications={notifications}
          />
        )}

        <Pagination
          count={10}
          page={page}
          onChange={(e, value) =>
            setPage(value)
          }
          sx={{ mt: 4, mb: 4 }}
        />
      </Container>
    </>
  );
}