import { useSelector } from "react-redux";
import LoginPage from "./components/LoginPage";
import HomePage from "./components/HomePage";
import Step1Profile from "./components/Step1Profile";
import Step2Songs from "./components/Step2Songs";
import Step3Payment from "./components/Step3Payment";
import Step4Success from "./components/Step4Success";

function App() {
  const { isLoggedIn, completed, currentStep } = useSelector(
    (state) => state.onboarding
  );

  if (!isLoggedIn) return <LoginPage />;
  if (completed) return <HomePage />;

  switch (currentStep) {
    case 1:
      return <Step1Profile />;
    case 2:
      return <Step2Songs />;
    case 3:
      return <Step3Payment />;
    case 4:
      return <Step4Success />;
    default:
      return <Step1Profile />;
  }
}

export default App;
