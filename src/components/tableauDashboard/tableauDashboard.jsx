"use client";
import { useEffect, useRef } from "react";
import "@tableau/embedding-api"; // important: registers <tableau-viz>

function TableauDashboard({ url }) {
  const vizRef = useRef(null);

  useEffect(() => {
    if (vizRef.current) {
      // Optional: you could manipulate the tableau-viz instance here if needed
      vizRef.current.src = url;
    }
  }, [url]);

  return (
    <tableau-viz
      ref={vizRef}
      src={url}
      toolbar="bottom"
      hide-tabs
      style={{ width: "100%", height: "600px", border: "none" }}
    />
  );
}

export default TableauDashboard;
