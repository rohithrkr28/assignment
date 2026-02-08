import { Formik, Form, Field } from "formik";
import { useDispatch } from "react-redux";
import { saveProfile } from "../app/onboardingSlice";

export default function Step1Profile() {
  const dispatch = useDispatch();

  return (
    <Formik
      initialValues={{ name: "", age: "", email: "" }}
      onSubmit={(values) => dispatch(saveProfile(values))}
    >
      <Form>
        <h2>Profile</h2>

        <Field name="name" placeholder="Name" />
        <Field name="age" placeholder="Age" />
        <Field name="email" placeholder="Email" />

        <button type="submit">Next</button>
      </Form>
    </Formik>
  );
}