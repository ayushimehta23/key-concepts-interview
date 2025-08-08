"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { createEvent } from "@/store/eventSlice";
import { useRouter } from "next/navigation";

export default function AddEvent() {
  const dispatch = useDispatch();
  const router = useRouter();

  const initialValues = {
    title: "",
    description: "",
    date: "",
    type: "",
    status: true,
    banner: null,
    location: "",
  };

  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    description: Yup.string().required("Description is required"),
    date: Yup.date().required("Date is required"),
    type: Yup.string().required("Type is required"),
    location: Yup.string().required("Location is required"),
  });

  const handleSubmit = (values) => {
    const eventData = {
        title: values.title,
        description: values.description,
        date: values.date,
        type: values.type,
        status: values.status,
        banner: values.banner,
        location: values.location
      };
    dispatch(createEvent(eventData));
    router.push("/");
  };

  return (
    <div className="container mt-5">
      <h2>Add Event</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue }) => (
          <Form>
            <div className="mb-3">
              <label>Title</label>
              <Field name="title" type="text" className="form-control" />
              <ErrorMessage
                name="title"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="mb-3">
              <label>Description</label>
              <Field
                as="textarea"
                name="description"
                rows="4"
                className="form-control"
              />
              <ErrorMessage
                name="description"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="mb-3">
              <label>Date</label>
              <Field name="date" type="date" className="form-control" />
              <ErrorMessage
                name="date"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="mb-3">
              <label>Type</label>
              <Field as="select" name="type" className="form-select">
                <option value="">Select Type</option>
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

            <div className="mb-3">
              <label>Location</label>
              <Field name="location" type="text" className="form-control" />
              <ErrorMessage
                name="location"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="form-check form-switch mb-3">
              <Field
                name="status"
                type="checkbox"
                className="form-check-input"
              />
              <label className="form-check-label">Active</label>
            </div>

<div className="mb-3">
  <label>Banner</label>
  <input
    type="file"
    className="form-control"
    accept="image/*"
    onChange={(e) => {
      const file = e.currentTarget.files[0];
      if (file) {
        setFieldValue("banner", file.name);
      }
    }}
  />
</div>

    
            <button type="submit" className="btn btn-primary">
              Save Event
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
