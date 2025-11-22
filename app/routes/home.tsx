import type { Route } from "./+types/home";
import App from "../App";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Auth0 React App" },
    { name: "description", content: "Welcome to Auth0 React Authentication!" },
  ];
}

export default function Home() {
  return <App />;
}
