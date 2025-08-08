"use client";

import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { fetchEvents, updateEvent } from "@/store/eventSlice";

export default function EditEventPage() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const { data: events, loading } = useSelector((state) => state.events);
  const [initialValues, setInitialValues] = useState(null);

  useEffect(() => {
    if (events.length === 0) {
      dispatch(fetchEvents());
    }
  }, [dispatch, events.length]);

  useEffect(() => {
    const existing = events.find((e) => String(e.id) === String(id));
    if (existing) {
      setInitialValues({
        title: existing.title || "",
        description: existing.description || "",
        date: existing.date || "",
        type: existing.type || "Webinar",
        status: existing.status || false,
        banner: existing.banner?.name || "",
        location: existing.location || "",
      });
    }
  }, [events, id]);

  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    description: Yup.string().required("Description is required"),
    date: Yup.date().required("Date is required"),
    type: Yup.string().required("Type is required"),
    location: Yup.string().required("Location is required"),
  });

  const handleSubmit = async (values) => {
    const updatedEvent = {
      id,
      ...values,
      banner: values.banner ? { name: values.banner } : {},
    };
    await dispatch(updateEvent(updatedEvent));
    router.push("/");
  };

  if (loading || !initialValues) {
    return <p className="p-4">Loading event details...</p>;
  }

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Edit Event</h1>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ setFieldValue, values }) => (
          <Form>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <Field name="title" className="form-control" />
              <ErrorMessage
                name="title"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <Field
                as="textarea"
                name="description"
                className="form-control"
                rows="4"
              />
              <ErrorMessage
                name="description"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Date</label>
              <Field type="date" name="date" className="form-control" />
              <ErrorMessage
                name="date"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Type</label>
              <Field as="select" name="type" className="form-select">
                <option value="Webinar">Webinar</option>
                <option value="Meetup">Meetup</option>
                <option value="Workshop">Workshop</option>
              </Field>
              <ErrorMessage
                name="type"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="form-check form-switch mb-3">
              <Field
                type="checkbox"
                name="status"
                className="form-check-input"
                checked={values.status}
                onChange={() => setFieldValue("status", !values.status)}
              />
              <label className="form-check-label">Active</label>
            </div>

            <div className="mb-3">
              <label className="form-label">Banner (Image Name)</label>
              <Field
                name="banner"
                className="form-control"
                placeholder="e.g. event.jpg"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Location</label>
              <Field name="location" className="form-control" />
              <ErrorMessage
                name="location"
                component="div"
                className="text-danger"
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
