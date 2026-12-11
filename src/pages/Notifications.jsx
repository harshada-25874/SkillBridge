import React, { useEffect, useState } from "react";
import "../App.css";
import "./Notifications.css";

const Notifications = () => {
  const [notificationList, setNotificationList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/notifications",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setNotificationList(data.notifications || []);
      }
    } catch (error) {
      console.error(
        "Notifications fetch error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/notifications/${id}/read`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setNotificationList((previous) =>
          previous.map((notification) =>
            notification._id === id
              ? {
                  ...notification,
                  isRead: true,
                }
              : notification
          )
        );
      }
    } catch (error) {
      console.error(
        "Mark notification read error:",
        error
      );
    }
  };

  const markAllAsRead = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/notifications/read-all",
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setNotificationList((previous) =>
          previous.map((notification) => ({
            ...notification,
            isRead: true,
          }))
        );
      }
    } catch (error) {
      console.error(
        "Mark all notifications read error:",
        error
      );
    }
  };

  const unreadCount = notificationList.filter(
    (notification) => !notification.isRead
  ).length;

  return (
    <div className="notifications-page">

      <div className="notifications-container">

        <div className="notifications-header">

          <div>
            <h1>🔔 Notifications</h1>

            <p>
              Stay updated with your latest activities.
            </p>
          </div>

          {unreadCount > 0 && (
            <button
              className="mark-all-read-btn"
              onClick={markAllAsRead}
            >
              Mark all as read
            </button>
          )}

        </div>

        <div className="notification-list">

          {loading ? (
            <div className="no-notifications">
              <div>🔔</div>
              <h2>Loading Notifications...</h2>
            </div>
          ) : notificationList.length === 0 ? (
            <div className="no-notifications">
              <div>🔔</div>
              <h2>No Notifications</h2>
              <p>You are all caught up!</p>
            </div>
          ) : (
            notificationList.map((notification) => {

              const isRead = notification.isRead;

              return (
                <div
                  key={notification._id}
                  className={
                    isRead
                      ? "notification-card read"
                      : "notification-card unread"
                  }
                  onClick={() =>
                    markAsRead(notification._id)
                  }
                >

                  <div className="notification-icon">
                    🔔
                  </div>

                  <div className="notification-content">

                    <p>
                      {notification.message}
                    </p>

                    <span>
                      {new Date(
                        notification.createdAt
                      ).toLocaleString()}
                    </span>

                  </div>

                  {!isRead && (
                    <div className="notification-dot"></div>
                  )}

                </div>
              );
            })
          )}

        </div>

      </div>

    </div>
  );
};

export default Notifications;