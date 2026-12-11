import { Formik, Form } from "formik";
import * as Yup from "yup";

import InputComponent from "../../atoms/inputs/input-component";
import InputProvider from "../../atoms/inputs/input-provider";

import type { SpecialEvent } from "../../../types/event.types";

import { SpecialEventFormStyles } from "./styles";

interface SpecialEventFormProps {
  onSave: (event: SpecialEvent) => void;
  onCancel: () => void;
}

interface EventFormValues {
  title: string;
  description: string;
  date: string;
  time: string;
  category: string;
}

const initialValues: EventFormValues = {
  title: "",
  description: "",
  date: "",
  time: "",
  category: "",
};

const dateTimeFields: {
  id: string;
  name: "date" | "time";
  type: "date" | "time";
  label: string;
}[] = [
  {
    id: "event-date",
    name: "date",
    type: "date",
    label: "Event Date",
  },
  {
    id: "event-time",
    name: "time",
    type: "time",
    label: "Event Time",
  },
];

const eventCategories = [
  {
    label: "Personal Moment",
    value: "Personal Moment",
  },
  {
    label: "Achievement",
    value: "Achievement",
  },
  {
    label: "Travel",
    value: "Travel",
  },
  {
    label: "Celebration",
    value: "Celebration",
  },
  {
    label: "Milestone",
    value: "Milestone",
  },
];

const validationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(60, "Title cannot exceed 60 characters")
    .required("Event title is required"),

  description: Yup.string()
    .trim()
    .min(10, "Description must contain at least 10 characters")
    .max(250, "Description cannot exceed 250 characters")
    .required("Description is required"),

  date: Yup.string()
    .required("Please select an event date")
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Please enter a valid date")
    .test("valid-date", "Please enter a valid date", (value) => {
      if (!value) {
        return false;
      }

      const [year, month, day] = value.split("-").map(Number);

      const selectedDate = new Date(year, month - 1, day);

      return (
        selectedDate.getFullYear() === year &&
        selectedDate.getMonth() === month - 1 &&
        selectedDate.getDate() === day
      );
    }),

  time: Yup.string()
    .required("Please select an event time")
    .matches(/^([01]\d|2[0-3]):[0-5]\d$/, "Please enter a valid time"),

  category: Yup.string().required("Please select an event category"),
});

function SpecialEventForm({ onSave, onCancel }: SpecialEventFormProps) {
  const handleSubmit = (values: EventFormValues) => {
    const newEvent: SpecialEvent = {
      id: Date.now(),
      type: "custom",
      title: values.title.trim(),
      description: values.description.trim(),
      date: values.date,
      time: values.time,
      icon: "✦",
      badge: values.category,
    };

    onSave(newEvent);
  };

  return (
    <SpecialEventFormStyles>
      <div className="form-heading">
        <span className="form-label">CREATE YOUR MOMENT</span>

        <h2>Create a Time Capsule</h2>

        <p>Preserve a moment that deserves a place in your timeline.</p>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          setFieldValue,
          setFieldTouched,
          isSubmitting,
        }) => (
          <Form className="event-form">
            <InputComponent
              id="event-title"
              name="title"
              type="text"
              label="Event Title"
              placeholder="Give your moment a name"
              value={values.title}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.title ? errors.title : ""}
              required
            />

            <InputProvider
              id="event-description"
              name="description"
              type="textarea"
              label="Description"
              placeholder="Tell us why this moment matters"
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.description ? errors.description : ""}
              rows={4}
              required
            />

            <div className="date-time-fields">
              {dateTimeFields.map((field) => (
                <InputComponent
                  key={field.name}
                  id={field.id}
                  name={field.name}
                  type={field.type}
                  label={field.label}
                  value={values[field.name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched[field.name] ? errors[field.name] : ""}
                  required
                />
              ))}
            </div>

            <InputProvider
              id="event-category"
              name="category"
              type="select"
              label="Category"
              placeholder="Choose a category"
              value={values.category}
              options={eventCategories}
              onChange={(value) => setFieldValue("category", value)}
              onBlur={() => setFieldTouched("category", true)}
              error={touched.category ? errors.category : ""}
              required
            />

            <div className="form-actions">
              <button
                className="cancel-button"
                type="button"
                onClick={onCancel}
              >
                Cancel
              </button>

              <button
                className="save-button"
                type="submit"
                disabled={isSubmitting}
              >
                Create Capsule
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </SpecialEventFormStyles>
  );
}

export default SpecialEventForm;
