import type { ProjectInput, ProjectPlan } from "./types";

function flattenWBS(
  nodes: { id: string; name: string; owner?: string; hours?: number; children?: any[] }[],
  depth = 0,
  out: string[][] = [],
): string[][] {
  for (const n of nodes) {
    out.push([
      `${"  ".repeat(depth)}${n.name}`,
      n.owner || "-",
      n.hours ? `${n.hours}h` : "-",
    ]);
    if (n.children?.length) flattenWBS(n.children, depth + 1, out);
  }
  return out;
}

export async function exportPlanToPdf(
  input: ProjectInput,
  plan: ProjectPlan,
): Promise<void> {
  const { default: jsPDF } = await import("jspdf");
  const autoTableMod = await import("jspdf-autotable");
  const autoTable = (autoTableMod as any).default || autoTableMod;

  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFillColor(11, 13, 19);
  doc.rect(0, 0, pageWidth, 100, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.text("AI Project Plan", 40, 50);
  doc.setFontSize(11);
  doc.setTextColor(180, 165, 255);
  doc.text(`${input.type} · ${input.complexity.toUpperCase()} complexity`, 40, 72);

  doc.setTextColor(40, 40, 40);
  doc.setFontSize(11);
  doc.text("Executive Summary", 40, 130);
  doc.setFontSize(10);
  const summaryLines = doc.splitTextToSize(plan.summary, pageWidth - 80);
  doc.text(summaryLines, 40, 150);

  autoTable(doc, {
    startY: 150 + summaryLines.length * 14 + 20,
    head: [["Phase", "Goal", "Start (d)", "Duration (d)"]],
    body: plan.phases.map((p) => [
      p.name,
      p.goal,
      String(p.startDay),
      String(p.durationDays),
    ]),
    headStyles: { fillColor: [110, 77, 255] },
    styles: { fontSize: 9, cellPadding: 6 },
    theme: "striped",
  });

  doc.addPage();
  doc.setFontSize(16);
  doc.setTextColor(20, 20, 30);
  doc.text("Work Breakdown Structure", 40, 50);
  autoTable(doc, {
    startY: 70,
    head: [["Task", "Owner", "Hours"]],
    body: flattenWBS(plan.wbs as any),
    headStyles: { fillColor: [74, 211, 255] },
    styles: { fontSize: 9, cellPadding: 6 },
    theme: "grid",
  });

  doc.addPage();
  doc.setFontSize(16);
  doc.text("Risk Register", 40, 50);
  autoTable(doc, {
    startY: 70,
    head: [["#", "Risk", "Impact", "Likelihood", "Mitigation"]],
    body: plan.risks.map((r, i) => [
      String(i + 1),
      r.title,
      r.impact.toUpperCase(),
      r.likelihood.toUpperCase(),
      r.mitigation,
    ]),
    headStyles: { fillColor: [220, 50, 90] },
    styles: { fontSize: 9, cellPadding: 6 },
    theme: "striped",
  });

  doc.save(`project-plan-${Date.now()}.pdf`);
}
