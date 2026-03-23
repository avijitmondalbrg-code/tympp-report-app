import React, { useState } from "react";

export default function InputForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    patientName: "",
    age: "",
    sex: "",
    referredBy: "",
    date: "",
    rightType: "",
    leftType: "",
    rightECV: "",
    leftECV: "",
    rightPressure: "",
    leftPressure: "",
    rightCompliance: "",
    leftCompliance: "",
    rightIPSI: ["", "", "", ""],
    leftIPSI: ["", "", "", ""],
    rightCONTRA: ["", "", "", ""],
    leftCONTRA: ["", "", "", ""],
    rightComment: "",
    leftComment: "",
    rightImpression: "",
    leftImpression: "",
  });

  const handleChange = (e, key, index) => {
    if (index !== undefined) {
      let arr = [...formData[key]];
      arr[index] = e.target.value;
      setFormData({ ...formData, [key]: arr });
    } else {
      setFormData({ ...formData, [key]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-5xl mx-auto bg-white p-8 rounded-lg shadow-lg space-y-6"
    >
      <h2 className="text-2xl font-bold text-gray-700">Patient Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          required
          type="text"
          placeholder="Patient Name"
          value={formData.patientName}
          onChange={(e) => handleChange(e, "patientName")}
          className="border p-2 rounded w-full"
        />
        <input
          required
          type="number"
          placeholder="Age"
          value={formData.age}
          onChange={(e) => handleChange(e, "age")}
          className="border p-2 rounded w-full"
        />
        <select
          value={formData.sex}
          onChange={(e) => handleChange(e, "sex")}
          className="border p-2 rounded w-full"
        >
          <option value="">Select Sex</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          required
          type="text"
          placeholder="Referred By"
          value={formData.referredBy}
          onChange={(e) => handleChange(e, "referredBy")}
          className="border p-2 rounded w-full"
        />
        <input
          required
          type="date"
          value={formData.date}
          onChange={(e) => handleChange(e, "date")}
          className="border p-2 rounded w-full"
        />
      </div>

      <h2 className="text-2xl font-bold text-gray-700 mt-6">Tympanometry Data</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Right Ear Type"
          value={formData.rightType}
          onChange={(e) => handleChange(e, "rightType")}
          className="border p-2 rounded w-full"
        />
        <input
          type="text"
          placeholder="Left Ear Type"
          value={formData.leftType}
          onChange={(e) => handleChange(e, "leftType")}
          className="border p-2 rounded w-full"
        />
        <input
          type="number"
          placeholder="Right Ear Canal Volume (ml)"
          value={formData.rightECV}
          onChange={(e) => handleChange(e, "rightECV")}
          className="border p-2 rounded w-full"
        />
        <input
          type="number"
          placeholder="Left Ear Canal Volume (ml)"
          value={formData.leftECV}
          onChange={(e) => handleChange(e, "leftECV")}
          className="border p-2 rounded w-full"
        />
        <input
          type="number"
          placeholder="Right Middle Ear Pressure (daPa)"
          value={formData.rightPressure}
          onChange={(e) => handleChange(e, "rightPressure")}
          className="border p-2 rounded w-full"
        />
        <input
          type="number"
          placeholder="Left Middle Ear Pressure (daPa)"
          value={formData.leftPressure}
          onChange={(e) => handleChange(e, "leftPressure")}
          className="border p-2 rounded w-full"
        />
        <input
          type="number"
          placeholder="Right Static Compliance (ml)"
          value={formData.rightCompliance}
          onChange={(e) => handleChange(e, "rightCompliance")}
          className="border p-2 rounded w-full"
        />
        <input
          type="number"
          placeholder="Left Static Compliance (ml)"
          value={formData.leftCompliance}
          onChange={(e) => handleChange(e, "leftCompliance")}
          className="border p-2 rounded w-full"
        />
      </div>

      <h2 className="text-2xl font-bold text-gray-700 mt-6">Acoustic Reflex</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
        {["500Hz","1KHz","2KHz","4KHz"].map((f,i)=>(
          <input key={`ripsi${i}`} placeholder={`Right IPSI ${f}`} value={formData.rightIPSI[i]} onChange={(e)=>handleChange(e,"rightIPSI",i)} className="border p-2 rounded w-full"/>
        ))}
        {["500Hz","1KHz","2KHz","4KHz"].map((f,i)=>(
          <input key={`lipsi${i}`} placeholder={`Left IPSI ${f}`} value={formData.leftIPSI[i]} onChange={(e)=>handleChange(e,"leftIPSI",i)} className="border p-2 rounded w-full"/>
        ))}
        {["500Hz","1KHz","2KHz","4KHz"].map((f,i)=>(
          <input key={`rcontra${i}`} placeholder={`Right CONTRA ${f}`} value={formData.rightCONTRA[i]} onChange={(e)=>handleChange(e,"rightCONTRA",i)} className="border p-2 rounded w-full"/>
        ))}
        {["500Hz","1KHz","2KHz","4KHz"].map((f,i)=>(
          <input key={`lcontra${i}`} placeholder={`Left CONTRA ${f}`} value={formData.leftCONTRA[i]} onChange={(e)=>handleChange(e,"leftCONTRA",i)} className="border p-2 rounded w-full"/>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-gray-700 mt-6">Comments & Impressions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <textarea placeholder="Right Ear Comment" value={formData.rightComment} onChange={(e)=>handleChange(e,"rightComment")} className="border p-2 rounded w-full"/>
        <textarea placeholder="Left Ear Comment" value={formData.leftComment} onChange={(e)=>handleChange(e,"leftComment")} className="border p-2 rounded w-full"/>
        <textarea placeholder="Right Ear Impression" value={formData.rightImpression} onChange={(e)=>handleChange(e,"rightImpression")} className="border p-2 rounded w-full"/>
        <textarea placeholder="Left Ear Impression" value={formData.leftImpression} onChange={(e)=>handleChange(e,"leftImpression")} className="border p-2 rounded w-full"/>
      </div>

      <button type="submit" className="mt-6 bg-blue-700 text-white py-2 px-6 rounded hover:bg-blue-800">Generate Report</button>
    </form>
  )
}