import React from "react";
import ErrorBoundary from "@/components/ErrorBoundary";
import ErrorProneComponent from "../components/ErrorProneComponent";


const Home: React.FC = () => {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Welcome to ReactGuard 🚀</h1>
      <p>This page will test our ErrorBoundary.</p>

      <ErrorBoundary>
        <ErrorProneComponent />
      </ErrorBoundary>
    </div>
  );
};

export default Home;
