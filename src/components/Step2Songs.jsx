import { Formik, Form, Field, FieldArray } from "formik";
import { useDispatch } from "react-redux";
import { saveSongs, setStep } from "../app/onboardingSlice";

export default function Step2Songs() {
  const dispatch = useDispatch();

  return (
    <Formik
      initialValues={{ songs: [""] }}
      onSubmit={(values) => dispatch(saveSongs(values.songs))}
    >
      {({ values }) => (
        <Form>
          <h2>Favorite Songs</h2>

          <FieldArray name="songs">
            {({ push, remove }) => (
              <>
                {values.songs.map((song, index) => (
                  <div key={index}>
                    <Field name={`songs.${index}`} />
                    <button type="button" onClick={() => remove(index)}>
                      Remove
                    </button>
                  </div>
                ))}

                <button type="button" onClick={() => push("")}>
                  Add Song
                </button>
              </>
            )}
          </FieldArray>

          <button type="button" onClick={() => dispatch(setStep(1))}>
            Back
          </button>

          <button type="submit">Next</button>
        </Form>
      )}
    </Formik>
  );
}