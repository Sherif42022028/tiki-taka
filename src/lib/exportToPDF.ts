import { TacticalReport } from "@/store/tacticalStore";

export async function exportToPDF(data: {
  formationId: string;
  aiReport: TacticalReport | null;
  canvasContainerElement: HTMLElement | null;
}) {
  const { formationId, aiReport, canvasContainerElement } = data;

  // Dynamic lazy import to keep initial bundle size ultra-small
  const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
    import("jspdf"),
    import("html2canvas"),
  ]);

  const dateStr = new Date().toISOString().split("T")[0];
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const pdfWidth = pdf.internal.pageSize.getWidth(); // 297mm
  const pdfHeight = pdf.internal.pageSize.getHeight(); // 210mm

  const addPageHeaderFooter = (pageNumber: number, totalPages: number) => {
    // Top Blaugrana Stripe (2mm)
    pdf.setFillColor(165, 0, 68); // Garnet
    pdf.rect(0, 0, pdfWidth / 2, 2, "F");
    pdf.setFillColor(0, 77, 152); // Blue
    pdf.rect(pdfWidth / 2, 0, pdfWidth / 2, 2, "F");

    // Header Background
    pdf.setFillColor(17, 24, 39);
    pdf.rect(0, 2, pdfWidth, 14, "F");

    // Header Title (Gold)
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.setTextColor(237, 187, 0); // Gold #EDBB00
    pdf.text("TikiTaka-Lab Tactical Report", 12, 11);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.setTextColor(180, 180, 180);
    pdf.text(`Formation: ${formationId} | Date: ${dateStr}`, pdfWidth - 12, 11, {
      align: "right",
    });

    // Footer Background
    pdf.setFillColor(17, 24, 39);
    pdf.rect(0, pdfHeight - 10, pdfWidth, 10, "F");

    pdf.setFontSize(7.5);
    pdf.setTextColor(140, 140, 140);
    pdf.text("Inspired by positional play philosophy. Not affiliated with FC Barcelona.", 12, pdfHeight - 4);
    pdf.text(`Page ${pageNumber} of ${totalPages}`, pdfWidth - 12, pdfHeight - 4, {
      align: "right",
    });
  };

  const totalPages = aiReport ? 2 : 1;

  // Page 1: Pitch Canvas Image Screenshot
  if (canvasContainerElement) {
    try {
      const canvas = await html2canvas(canvasContainerElement, {
        scale: 2, // 2x high resolution
        useCORS: true,
        backgroundColor: "#0A0E1A",
      });

      const imgData = canvas.toDataURL("image/png");
      const imgWidth = 230; // mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const imgX = (pdfWidth - imgWidth) / 2;
      const imgY = (pdfHeight - imgHeight) / 2 + 2;

      pdf.setFillColor(10, 14, 26);
      pdf.rect(0, 16, pdfWidth, pdfHeight - 26, "F");

      pdf.addImage(imgData, "PNG", imgX, imgY, imgWidth, imgHeight);
      addPageHeaderFooter(1, totalPages);
    } catch (err) {
      console.error("Canvas screenshot capture failed:", err);
    }
  }

  // Page 2: AI Analysis Report (if available)
  if (aiReport) {
    pdf.addPage();
    pdf.setFillColor(10, 14, 26);
    pdf.rect(0, 16, pdfWidth, pdfHeight - 26, "F");

    let currY = 27;

    // Report Title
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.setTextColor(237, 187, 0);
    pdf.text("Positional Play Tactical Analysis", 16, currY);
    currY += 10;

    // Strengths Section
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.setTextColor(34, 197, 94); // Green
    pdf.text("STRENGTHS", 16, currY);
    currY += 6;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9.5);
    pdf.setTextColor(220, 220, 220);
    aiReport.strengths.forEach((s) => {
      pdf.text(`•  ${s}`, 20, currY);
      currY += 6;
    });
    currY += 4;

    // Weaknesses Section
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.setTextColor(245, 158, 11); // Amber
    pdf.text("WEAKNESSES", 16, currY);
    currY += 6;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9.5);
    pdf.setTextColor(220, 220, 220);
    aiReport.weaknesses.forEach((w) => {
      pdf.text(`•  ${w}`, 20, currY);
      currY += 6;
    });
    currY += 4;

    // Recommendations Section
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(11);
    pdf.setTextColor(56, 189, 248); // Sky Blue
    pdf.text("RECOMMENDATIONS & METER SHIFTS", 16, currY);
    currY += 6;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9.5);
    pdf.setTextColor(220, 220, 220);
    aiReport.recommendations.forEach((r) => {
      pdf.text(`•  ${r}`, 20, currY);
      currY += 6;
    });

    addPageHeaderFooter(2, totalPages);
  }

  const filename = `tactical-report-${formationId}-${dateStr}.pdf`;
  pdf.save(filename);
}
