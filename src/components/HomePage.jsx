import { useSelector } from "react-redux";

export default function HomePage() {
  const name = useSelector((state) => state.onboarding.profile.name);

  return <h1>Welcome {name || "User"} 🎉</h1>;
}