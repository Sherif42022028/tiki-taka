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
    // Header
    pdf.setFillColor(17, 17, 17);
    pdf.rect(0, 0, pdfWidth, 14, "F");

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    pdf.setTextColor(247, 181, 56); // Gold #F7B538
    pdf.text("TikiTaka-Lab Tactical Report", 12, 9);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);
    pdf.setTextColor(180, 180, 180);
    pdf.text(`Formation: ${formationId} | Date: ${dateStr}`, pdfWidth - 12, 9, {
      align: "right",
    });

    // Footer
    pdf.setFillColor(17, 17, 17);
    pdf.rect(0, pdfHeight - 10, pdfWidth, 10, "F");

    pdf.setFontSize(8);
    pdf.setTextColor(120, 120, 120);
    pdf.text("La Masia Positional Play Analysis Engine", 12, pdfHeight - 4);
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
        backgroundColor: "#0a0a0a",
      });

      const imgData = canvas.toDataURL("image/png");
      const imgWidth = 230; // mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const imgX = (pdfWidth - imgWidth) / 2;
      const imgY = (pdfHeight - imgHeight) / 2 + 2;

      pdf.setFillColor(10, 10, 10);
      pdf.rect(0, 14, pdfWidth, pdfHeight - 24, "F");

      pdf.addImage(imgData, "PNG", imgX, imgY, imgWidth, imgHeight);
      addPageHeaderFooter(1, totalPages);
    } catch (err) {
      console.error("Canvas screenshot capture failed:", err);
    }
  }

  // Page 2: AI Analysis Report (or fallback text)
  if (aiReport) {
    pdf.addPage();
    pdf.setFillColor(10, 10, 10);
    pdf.rect(0, 14, pdfWidth, pdfHeight - 24, "F");

    let currY = 25;

    // Report Title
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.setTextColor(247, 181, 56);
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
