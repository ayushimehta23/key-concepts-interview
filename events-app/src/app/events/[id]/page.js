"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useRouter } from "next/navigation";
import { fetchEvents, deleteEvent } from "@/store/eventSlice";

export default function ViewEvent() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const { data: events, loading } = useSelector((state) => state.events);

  const [event, setEvent] = useState(null);

  useEffect(() => {
    if (events.length === 0) {
      dispatch(fetchEvents());
    }
  }, [dispatch, events.length]);

  useEffect(() => {
    const found = events.find((e) => String(e.id) === String(id));
    if (found) setEvent(found);
  }, [events, id]);

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this event?")) {
      dispatch(deleteEvent(id));
      router.push("/dashboard");
    }
  };

  if (loading) return <p className="p-4">Loading...</p>;
  if (!event) return <p className="p-4 text-danger">Event not found.</p>;

  return (
    <div className="container mt-5">
      <div className="card shadow-lg border-0">
        <div className="row g-0">
          <div className="col-md-5">
            <img
              src={event.image || "/images/default-event.jpg"}
              alt={event.title}
              className="img-fluid rounded-start"
              style={{ height: "100%", objectFit: "cover" }}
            />
          </div>
          <div className="col-md-7">
            <div className="card-body">
              <h2 className="card-title mb-3">{event.title}</h2>
              <p className="text-muted mb-2">
                <strong>Date:</strong> {event.date}
              </p>
              <p className="text-muted mb-2">
                <strong>Location:</strong> {event.location}
              </p>
              <p className="card-text">{event.description}</p>

              <div className="d-flex gap-2 mt-4">
                <button
                  className="btn btn-primary"
                  onClick={() => router.push(`/edit-event/${event.id}`)}
                >
                  ✏️ Edit
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                  🗑 Delete
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => router.push("/dashboard")}
                >
                  ⬅ Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
