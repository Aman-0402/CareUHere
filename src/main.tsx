import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./motion.css";

const page = document.body.dataset.page as Parameters<typeof App>[0]["page"];
createRoot(document.getElementById("root")!).render(<App page={page} />);
