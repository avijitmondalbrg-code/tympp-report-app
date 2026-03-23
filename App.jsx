import React, { useState } from "react";
import InputForm from "./components/InputForm";
import ReportPreview from "./components/ReportPreview";

function App() {
  const [formData, setFormData] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {!formData ? (
        <InputForm onSubmit={setFormData}/>
      ) : (
        <ReportPreview data={formData}/>
      )}
    </div>
  )
}

export default App;