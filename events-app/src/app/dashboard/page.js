"use client";

import { deleteEvent, fetchEvents } from "@/store/eventSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { data: events, loading, error } = useSelector((state) => state.events);
  const [showList, setShowList] = useState(false);

  // Filters
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    if (events.length === 0) {
      dispatch(fetchEvents());
    }
  }, [dispatch, events.length]);

  const now = new Date();
  const todayStr = now.toISOString().split("T")[0];

  const counts = {
    total: events.length,
    upcoming: events.filter((e) => new Date(e.date) > now).length,
    ongoing: events.filter((e) => e.date === todayStr).length,
    past: events.filter((e) => new Date(e.date) < now).length,
  };

  // Apply filters
  const filteredEvents = events
    .filter((event) => {
      if (typeFilter && event.type !== typeFilter) return false;
      if (statusFilter) {
        const eventDate = new Date(event.date);
        if (statusFilter === "upcoming" && !(eventDate > now)) return false;
        if (statusFilter === "ongoing" && event.date !== todayStr) return false;
        if (statusFilter === "past" && !(eventDate < now)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Events Dashboard</h1>

      {/* View List & Add Event Buttons */}
      <div className="d-flex gap-2 mb-3">
        <button
          className="btn btn-outline-primary"
          onClick={() => setShowList(!showList)}
        >
          {showList ? "Hide Events List" : "View Events List"}
        </button>

        <Link href="/add-event" className="btn btn-success">
          ➕ Add New Event
        </Link>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      {/* Stats Cards */}
      <div className="row">
        <div className="col-md-3">
          <div className="card text-bg-primary mb-3">
            <div className="card-body">
              <h5>Total Events</h5>
              <p className="fs-3">{counts.total}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-success mb-3">
            <div className="card-body">
              <h5>Upcoming</h5>
              <p className="fs-3">{counts.upcoming}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-warning mb-3">
            <div className="card-body">
              <h5>Ongoing</h5>
              <p className="fs-3">{counts.ongoing}</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-danger mb-3">
            <div className="card-body">
              <h5>Past</h5>
              <p className="fs-3">{counts.past}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      {showList && (
        <div className="mb-3 d-flex gap-3">
          <select
            className="form-select w-auto"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="">All Types</option>
            <option value="Conference">Conference</option>
            <option value="Workshop">Workshop</option>
            <option value="Webinar">Webinar</option>
            <option value="Webinar">Meetup</option>
          </select>

          <select
            className="form-select w-auto"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="upcoming">Upcoming</option>
            <option value="ongoing">Ongoing</option>
            <option value="past">Past</option>
          </select>

          <select
            className="form-select w-auto"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">Sort by Date ↑</option>
            <option value="desc">Sort by Date ↓</option>
          </select>
        </div>
      )}

      {/* Events Table */}
      {showList && (
        <div className="mt-4">
          <h3>Events List</h3>
          <table className="table table-bordered mt-2">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Date</th>
                <th>Location</th>
                <th>Type</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEvents.map((event) => (
                <tr key={event.id}>
                  <td>{event.id}</td>
                  <td>{event.title}</td>
                  <td>{event.date}</td>
                  <td>{event.location}</td>
                  <td>{event.type || "-"}</td>
                  <td className="d-flex gap-2">
                    {/* View Details */}
                    <Link
                      href={`/events/${event.id}`}
                      className="btn btn-sm btn-info"
                      title="View Details"
                    >
                      👁 View
                    </Link>

                    {/* Edit */}
                    <Link
                      href={`/edit-event/${event.id}`}
                      className="btn btn-sm btn-warning"
                    >
                      ✏️ Edit
                    </Link>

                    {/* Delete */}
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => {
                        if (confirm("Are you sure to delete this event?")) {
                          dispatch(deleteEvent(event.id));
                        }
                      }}
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center">
                    No events found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
