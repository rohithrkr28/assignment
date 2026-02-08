import { useDispatch } from "react-redux";
import { completeOnboarding } from "../app/onboardingSlice";

export default function Step4Success() {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Onboarding Completed Successfully</h2>

      <button onClick={() => dispatch(completeOnboarding())}>
        Go to Home
      </button>
    </div>
  );
}