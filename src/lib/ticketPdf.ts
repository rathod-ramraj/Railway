import type { PlatformBooking } from "./platformStore";

function sanitizePdfText(input: string): string {
  return input
    .replaceAll("₹", "INR ")
    .replaceAll("→", "->")
    .replaceAll("–", "-")
    .replaceAll("•", "|")
    .replace(/[^\x20-\x7E]/g, "")
    .replaceAll("\\", "\\\\")
    .replaceAll("(", "\\(")
    .replaceAll(")", "\\)");
}

/**
 * Builds a minimal standards-compliant PDF 1.4 e-ticket document entirely client-side
 * without external libraries and triggers a browser file download.
 */
export function downloadBookingTicketPdf(booking: PlatformBooking) {
  const lines: { text: string; size: number; bold?: boolean; yStep: number }[] = [
    { text: "IRCTC RAIL CONNECT - ELECTRONIC RESERVATION SLIP", size: 14, bold: true, yStep: 24 },
    { text: `Booking Reference / PNR: ${booking.pnr}   |   Status: ${booking.status.toUpperCase()}`, size: 11, bold: true, yStep: 20 },
    { text: `Booking ID: ${booking.id}   |   Booked At: ${booking.bookedAt}`, size: 9, yStep: 18 },
    { text: "--------------------------------------------------------------------------------", size: 9, yStep: 16 },
    { text: `${booking.mode.toUpperCase()} DETAILS: ${booking.title}`, size: 11, bold: true, yStep: 18 },
    { text: booking.subtitle, size: 10, yStep: 16 },
    { text: `From: ${booking.from} (${booking.departureTime})   ->   To: ${booking.to} (${booking.arrivalTime})`, size: 10, yStep: 16 },
    { text: `Journey Date: ${booking.dateLabel}`, size: 10, yStep: 16 },
    { text: `Class / Room / Seat Type: ${booking.classOrRoom}`, size: 10, yStep: 16 },
    { text: `Quota / Policy: ${booking.quotaOrPolicy}`, size: 10, yStep: 20 },
    { text: "PASSENGER / GUEST DETAILS", size: 11, bold: true, yStep: 18 },
    ...booking.passengers.map((p, idx) => ({
      text: `${idx + 1}. ${p.name} (${p.age} yrs, ${p.gender}) - Seat/Allocation: ${p.seatAssignment} [${p.status}]`,
      size: 10,
      yStep: 15,
    })),
    { text: "--------------------------------------------------------------------------------", size: 9, yStep: 18 },
    { text: "PAYMENT SUMMARY", size: 11, bold: true, yStep: 18 },
    { text: `Base Fare: INR ${booking.baseFare.toLocaleString("en-IN")}`, size: 10, yStep: 15 },
    { text: `Taxes & Convenience Fees: INR ${booking.taxesAndFees.toLocaleString("en-IN")}`, size: 10, yStep: 15 },
    { text: `Promo Savings: -INR ${booking.discount.toLocaleString("en-IN")}`, size: 10, yStep: 15 },
    { text: `Total Paid (${booking.paymentMethod}): INR ${booking.totalPaid.toLocaleString("en-IN")}`, size: 11, bold: true, yStep: 20 },
    { text: `Contact: ${booking.contactEmail} | ${booking.contactPhone}`, size: 9, yStep: 16 },
    { text: "Carry any original photo ID proof during travel. Helpline: 14646 / 139.", size: 9, yStep: 16 },
  ];

  const streamOps: string[] = ["BT"];
  let y = 760;
  for (const line of lines) {
    if (y < 48) break;
    const fontKey = line.bold ? "/F2" : "/F1";
    streamOps.push(`${fontKey} ${line.size} Tf`);
    streamOps.push(`1 0 0 1 48 ${y} Tm`);
    streamOps.push(`(${sanitizePdfText(line.text)}) Tj`);
    y -= line.yStep;
  }
  streamOps.push("ET");
  const contentStream = streamOps.join("\n");

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    `6 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `IRCTC-Ticket-${booking.pnr}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadCsvReport(filename: string, headers: string[], rows: (string | number)[][]) {
  const escapeCell = (val: string | number) => {
    const s = String(val).replaceAll('"', '""');
    return `"${s}"`;
  };
  const csv = [headers.map(escapeCell).join(","), ...rows.map((r) => r.map(escapeCell).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
