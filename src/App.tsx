import React, { useEffect, useRef } from "react";
import WebViewer from "@pdftron/webviewer";

const App = () => {
  const viewerRef = useRef(null);
  const instanceRef = useRef(null);

  const initializedRef = useRef(false);

  useEffect(() => {
    WebViewer(
      {
        path: "/lib/webviewer",
        enableOfficeEditing: true,
        licenseKey: import.meta.env.VITE_API_KEY,
      },
      viewerRef.current
    ).then((instance) => {
      instanceRef.current = instance;
      initializedRef.current = true;
      console.log("✅ WebViewer initialized.");
    });
  }, []);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file || !instanceRef.current) return;

    try {
      await instanceRef.current.UI.loadDocument(file, {
        filename: file.name,
        enableOfficeEditing: true,
      });
      console.log("Loaded:", file.name);
    } catch (error) {
      console.error("Error loading DOCX file:", error);
    }
  };

  return (
    <div className="App" style={{ height: "100vh" }}>
      <div style={{ padding: "10px", background: "#f0f0f0" }}>
        <input type="file" accept=".docx" onChange={handleFileChange} style={{ fontSize: "16px" }} />
      </div>
      <div ref={viewerRef} className="webviewer" style={{ height: "calc(100% - 50px)" }} />
    </div>
  );
};

export default App;
