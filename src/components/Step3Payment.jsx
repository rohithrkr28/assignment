import { Formik, Form, Field } from "formik";
import { useDispatch } from "react-redux";

import { savePayment, setStep } from "../app/onboardingSlice";

export default function Step3Payment() {
  const dispatch = useDispatch();

  return (
    <Formik
      initialValues={{ card: "", expiry: "", cvv: "" }}
      onSubmit={(values) => dispatch(savePayment(values))}
    >
      <Form>
        <h2>Payment</h2>

        <Field name="card" placeholder="Card Number" />
        <Field name="expiry" placeholder="MM/YY" />
        <Field name="cvv" placeholder="CVV" />

        <button type="button" onClick={() => dispatch(setStep(2))}>
          Back
        </button>

        <button type="submit">Next</button>
      </Form>
    </Formik>
  );
}