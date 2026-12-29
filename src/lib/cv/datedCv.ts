import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

/**
 * Loads the static CV PDF (/cv/Atia_Sanjida_CV.pdf) and stamps the user's
 * current local date (DD / MM / YYYY) neatly into the Declaration Date slots
 * on page 2. Runs 100% client-side so it works on both static hosting and Node.
 */
export async function generateDatedCvBlob(cvUrl: string): Promise<Blob> {
  const response = await fetch(cvUrl, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to fetch CV PDF (${response.status})`);
  }

  const pdfBytes = await response.arrayBuffer();
  const pdfDoc = await PDFDocument.load(pdfBytes);
  const pages = pdfDoc.getPages();
  const lastPage = pages[pages.length - 1];
  const pageHeight = lastPage.getHeight();
  const font = await pdfDoc.embedFont(StandardFonts.TimesRoman);

  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = String(now.getFullYear());

  const fontSize = 9.5;
  const inkColor = rgb(0.08, 0.11, 0.18);

  // Exact bottom-up baseline sitting cleanly over the "____ / ____ / ______" underscores on page 2
  const baselineY = pageHeight - 781.4;

  const drawCentered = (text: string, slotStart: number, slotEnd: number) => {
    // Mask out the baked-in underscore line under each date slot before stamping the date
    lastPage.drawRectangle({
      x: slotStart - 0.8,
      y: baselineY - 3.8,
      width: slotEnd - slotStart + 1.6,
      height: 4.5,
      color: rgb(1, 1, 1),
    });

    const textWidth = font.widthOfTextAtSize(text, fontSize);
    const x = slotStart + (slotEnd - slotStart - textWidth) / 2;
    lastPage.drawText(text, {
      x,
      y: baselineY,
      size: fontSize,
      font,
      color: inkColor,
    });
  };

  drawCentered(dd, 481.0, 499.0);
  drawCentered(mm, 507.0, 525.0);
  drawCentered(yyyy, 532.0, 559.5);

  const updatedBytes = await pdfDoc.save();
  const buffer = updatedBytes.buffer.slice(
    updatedBytes.byteOffset,
    updatedBytes.byteOffset + updatedBytes.byteLength
  ) as ArrayBuffer;
  return new Blob([buffer], { type: "application/pdf" });
}

export async function openAndDownloadDatedCv(
  cvUrl: string,
  filename = "Atia_Sanjida_CV.pdf",
  options: { openInNewTab?: boolean; download?: boolean } = {
    openInNewTab: true,
    download: true,
  }
): Promise<void> {
  // Pre-open a tab synchronously inside the click gesture so popup blockers never block it
  const popup = options.openInNewTab ? window.open("about:blank", "_blank") : null;

  try {
    const blob = await generateDatedCvBlob(cvUrl);
    const blobUrl = URL.createObjectURL(blob);

    if (options.openInNewTab) {
      if (popup) {
        popup.opener = null;
        popup.location.href = blobUrl;
      } else {
        window.open(blobUrl, "_blank", "noopener,noreferrer");
      }
    }

    if (options.download) {
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    // Revoke after browser has time to open/save the PDF
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
  } catch {
    if (popup) {
      popup.opener = null;
      popup.location.href = cvUrl;
    } else if (options.openInNewTab) {
      window.open(cvUrl, "_blank", "noopener,noreferrer");
    }

    if (options.download) {
      const link = document.createElement("a");
      link.href = cvUrl;
      link.download = filename;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }
}
