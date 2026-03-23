import React from "react";
import jsPDF from "jspdf";

export default function ReportPreview({ data }) {
  const generatePDF = () => {
    const doc = new jsPDF();
    let y = 20;
    doc.setFontSize(18);
    doc.text("REPORT ON TYMPANOMETRY", 20, y); y+=10;
    doc.setFontSize(12);
    doc.text(`Patient Name: ${data.patientName}   Age/Sex: ${data.age}/${data.sex}`, 20, y); y+=7;
    doc.text(`Referred By: ${data.referredBy}   Date: ${data.date}`, 20, y); y+=10;

    doc.setFontSize(14);
    doc.text("Tympanometry Data", 20, y); y+=7;
    doc.setFontSize(12);

    // Tympanometry Table
    const tymTable = [
      ["Ear","Type","Ear Canal Volume (ml)","Middle Ear Pressure (daPa)","Static Compliance (ml)"],
      ["Right Ear",data.rightType,data.rightECV,data.rightPressure,data.rightCompliance],
      ["Left Ear",data.leftType,data.leftECV,data.leftPressure,data.leftCompliance]
    ];
    doc.autoTable({ startY: y, head: [tymTable[0]], body: tymTable.slice(1), theme:"grid" }); 
    y += 30;

    doc.setFontSize(14);
    doc.text("Acoustic Reflex (IPSI / CONTRA)", 20, y); y+=7;
    const arTable = [
      ["Ear","500Hz","1KHz","2KHz","4KHz"],
      ["Right IPSI", ...data.rightIPSI],
      ["Left IPSI", ...data.leftIPSI],
      ["Right CONTRA", ...data.rightCONTRA],
      ["Left CONTRA", ...data.leftCONTRA]
    ];
    doc.autoTable({ startY: y, head: [arTable[0]], body: arTable.slice(1), theme:"grid" });
    y+=50;

    doc.text(`RIGHT EAR Comment: ${data.rightComment}`, 20, y); y+=7;
    doc.text(`LEFT EAR Comment: ${data.leftComment}`, 20, y); y+=10;
    doc.text("IMPRESSION:", 20, y); y+=7;
    doc.text(`RIGHT EAR: ${data.rightImpression}`, 30, y); y+=7;
    doc.text(`LEFT EAR: ${data.leftImpression}`, 30, y); y+=10;
    doc.text("Audiologist", 20, y);

    doc.save(`TYMP_REPORT_${data.patientName}.pdf`);
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-gray-700 mb-4">Report Preview</h2>
      <button onClick={generatePDF} className="bg-green-600 text-white py-2 px-6 rounded hover:bg-green-700">Download PDF</button>
    </div>
  )
}