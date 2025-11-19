import "../styles/globals.css";
import type { AppProps } from "next/app";
import Sidebar from "./components/Sidebar";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 w-full p-6">
        <Component {...pageProps} />
      </div>
    </div>
  );
}
