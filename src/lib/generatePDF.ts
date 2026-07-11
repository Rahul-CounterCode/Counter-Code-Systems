import jsPDF from "jspdf";
import { siteConfig } from "@/config/siteConfig";

// Brand colors (from design system)
const COLORS = {
  teal: [36, 178, 156] as [number, number, number],
  tealLight: [230, 247, 244] as [number, number, number],
  dark: [32, 38, 46] as [number, number, number],
  darkText: [45, 55, 65] as [number, number, number],
  mutedText: [100, 110, 120] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
  lightBg: [248, 249, 250] as [number, number, number],
  border: [220, 225, 230] as [number, number, number],
};

const PAGE_W = 297; // A4 landscape width
const PAGE_H = 210; // A4 landscape height
const MARGIN = 20;
const CONTENT_W = PAGE_W - MARGIN * 2;

function addSlideNumber(doc: jsPDF, num: number, total: number) {
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.mutedText);
  doc.text(`${num} / ${total}`, PAGE_W - MARGIN, PAGE_H - 10, { align: "right" });
}

function drawAccentBar(doc: jsPDF) {
  doc.setFillColor(...COLORS.teal);
  doc.rect(0, 0, 6, PAGE_H, "F");
}

function drawSectionTitle(doc: jsPDF, title: string, y: number): number {
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.teal);
  doc.text(title.toUpperCase(), MARGIN, y);
  doc.setDrawColor(...COLORS.teal);
  doc.setLineWidth(0.5);
  doc.line(MARGIN, y + 2, MARGIN + 40, y + 2);
  return y + 10;
}

export function generateCompanyDeck(): void {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const { home, services, industries, caseStudies, about, approach } = siteConfig;
  const totalSlides = 8;
  let slideNum = 0;

  // ===== SLIDE 1: Title =====
  slideNum++;
  doc.setFillColor(...COLORS.dark);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");
  // Accent stripe
  doc.setFillColor(...COLORS.teal);
  doc.rect(0, PAGE_H - 8, PAGE_W, 8, "F");
  // Company name
  doc.setFontSize(42);
  doc.setTextColor(...COLORS.white);
  doc.text(siteConfig.name, PAGE_W / 2, PAGE_H / 2 - 20, { align: "center" });
  // Tagline
  doc.setFontSize(16);
  doc.setTextColor(...COLORS.teal);
  doc.text(siteConfig.tagline, PAGE_W / 2, PAGE_H / 2 + 5, { align: "center" });
  // Subtitle
  doc.setFontSize(11);
  doc.setTextColor(180, 190, 200);
  const descLines = doc.splitTextToSize(siteConfig.description, 200);
  doc.text(descLines, PAGE_W / 2, PAGE_H / 2 + 20, { align: "center" });
  addSlideNumber(doc, slideNum, totalSlides);

  // ===== SLIDE 2: The Problem =====
  doc.addPage();
  slideNum++;
  drawAccentBar(doc);
  let y = drawSectionTitle(doc, "The Challenge", MARGIN + 5);
  doc.setFontSize(26);
  doc.setTextColor(...COLORS.dark);
  doc.text(home.problem.title, MARGIN, y + 10);
  doc.setFontSize(12);
  doc.setTextColor(...COLORS.mutedText);
  doc.text(home.problem.subtitle, MARGIN, y + 20);

  y += 35;
  const painColW = CONTENT_W / 2 - 5;
  home.problem.pains.forEach((pain, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const px = MARGIN + col * (painColW + 10);
    const py = y + row * 40;

    doc.setFillColor(...COLORS.lightBg);
    doc.roundedRect(px, py, painColW, 35, 2, 2, "F");

    doc.setFontSize(12);
    doc.setTextColor(...COLORS.dark);
    doc.text(pain.title, px + 6, py + 12);

    doc.setFontSize(9);
    doc.setTextColor(...COLORS.mutedText);
    const lines = doc.splitTextToSize(pain.description, painColW - 12);
    doc.text(lines, px + 6, py + 20);
  });
  addSlideNumber(doc, slideNum, totalSlides);

  // ===== SLIDE 3: Who We Are =====
  doc.addPage();
  slideNum++;
  drawAccentBar(doc);
  y = drawSectionTitle(doc, "About Us", MARGIN + 5);

  doc.setFontSize(24);
  doc.setTextColor(...COLORS.dark);
  doc.text(about.title, MARGIN, y + 10);

  doc.setFontSize(11);
  doc.setTextColor(...COLORS.darkText);
  y += 22;
  about.story.forEach((paragraph) => {
    const lines = doc.splitTextToSize(paragraph, CONTENT_W - 10);
    doc.text(lines, MARGIN, y);
    y += lines.length * 5 + 4;
  });

  // Values
  y += 5;
  doc.setFontSize(14);
  doc.setTextColor(...COLORS.teal);
  doc.text("Our Values", MARGIN, y);
  y += 8;

  about.values.forEach((val, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const vx = MARGIN + col * (CONTENT_W / 2);
    const vy = y + row * 18;

    doc.setFillColor(...COLORS.teal);
    doc.circle(vx + 3, vy - 1, 1.5, "F");

    doc.setFontSize(10);
    doc.setTextColor(...COLORS.dark);
    doc.text(val.title, vx + 8, vy);

    doc.setFontSize(8);
    doc.setTextColor(...COLORS.mutedText);
    doc.text(val.description, vx + 8, vy + 5);
  });
  addSlideNumber(doc, slideNum, totalSlides);

  // ===== SLIDE 4: Services =====
  doc.addPage();
  slideNum++;
  drawAccentBar(doc);
  y = drawSectionTitle(doc, "Services", MARGIN + 5);

  doc.setFontSize(24);
  doc.setTextColor(...COLORS.dark);
  doc.text(services.title, MARGIN, y + 10);
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.mutedText);
  doc.text(services.subtitle, MARGIN, y + 18);

  y += 30;
  const svcColW = (CONTENT_W - 20) / 3;
  services.items.forEach((svc, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const sx = MARGIN + col * (svcColW + 10);
    const sy = y + row * 42;

    doc.setFillColor(...COLORS.lightBg);
    doc.roundedRect(sx, sy, svcColW, 36, 2, 2, "F");

    // Teal dot
    doc.setFillColor(...COLORS.teal);
    doc.circle(sx + 6, sy + 10, 2, "F");

    doc.setFontSize(10);
    doc.setTextColor(...COLORS.dark);
    doc.text(svc.title, sx + 12, sy + 12);

    doc.setFontSize(8);
    doc.setTextColor(...COLORS.mutedText);
    const lines = doc.splitTextToSize(svc.description, svcColW - 16);
    doc.text(lines, sx + 6, sy + 20);
  });
  addSlideNumber(doc, slideNum, totalSlides);

  // ===== SLIDE 5: Industries =====
  doc.addPage();
  slideNum++;
  drawAccentBar(doc);
  y = drawSectionTitle(doc, "Industries", MARGIN + 5);

  doc.setFontSize(24);
  doc.setTextColor(...COLORS.dark);
  doc.text(industries.title, MARGIN, y + 10);
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.mutedText);
  doc.text(industries.subtitle, MARGIN, y + 18);

  y += 35;
  industries.items.forEach((ind, i) => {
    const cardW = CONTENT_W / 2 - 10;
    const ix = MARGIN + i * (cardW + 20);

    doc.setFillColor(...COLORS.tealLight);
    doc.roundedRect(ix, y, cardW, 60, 3, 3, "F");

    doc.setDrawColor(...COLORS.teal);
    doc.setLineWidth(0.5);
    doc.roundedRect(ix, y, cardW, 60, 3, 3, "S");

    doc.setFontSize(16);
    doc.setTextColor(...COLORS.dark);
    doc.text(ind.title, ix + 10, y + 18);

    doc.setFontSize(10);
    doc.setTextColor(...COLORS.darkText);
    const lines = doc.splitTextToSize(ind.description, cardW - 20);
    doc.text(lines, ix + 10, y + 28);
  });
  addSlideNumber(doc, slideNum, totalSlides);

  // ===== SLIDE 6: Approach =====
  doc.addPage();
  slideNum++;
  drawAccentBar(doc);
  y = drawSectionTitle(doc, "Our Approach", MARGIN + 5);

  doc.setFontSize(24);
  doc.setTextColor(...COLORS.dark);
  doc.text(approach.title, MARGIN, y + 10);
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.mutedText);
  doc.text(approach.subtitle, MARGIN, y + 18);

  y += 32;
  const phaseW = (CONTENT_W - 30) / 4;
  approach.phases.forEach((phase, i) => {
    const px = MARGIN + i * (phaseW + 10);

    // Phase number circle
    doc.setFillColor(...COLORS.teal);
    doc.circle(px + phaseW / 2, y + 8, 8, "F");
    doc.setFontSize(12);
    doc.setTextColor(...COLORS.white);
    doc.text(phase.number, px + phaseW / 2, y + 10, { align: "center" });

    // Title
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.dark);
    doc.text(phase.title, px + phaseW / 2, y + 24, { align: "center" });

    // Description
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.mutedText);
    const lines = doc.splitTextToSize(phase.description, phaseW - 4);
    doc.text(lines, px + phaseW / 2, y + 32, { align: "center" });

    // Deliverables
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.teal);
    let dy = y + 55;
    phase.deliverables.forEach((d) => {
      doc.text(`• ${d}`, px + 4, dy);
      dy += 5;
    });

    // Connector arrow
    if (i < approach.phases.length - 1) {
      doc.setDrawColor(...COLORS.border);
      doc.setLineWidth(0.3);
      doc.line(px + phaseW + 2, y + 8, px + phaseW + 8, y + 8);
    }
  });
  addSlideNumber(doc, slideNum, totalSlides);

  // ===== SLIDE 7: Case Studies =====
  doc.addPage();
  slideNum++;
  drawAccentBar(doc);
  y = drawSectionTitle(doc, "Proven Results", MARGIN + 5);

  doc.setFontSize(24);
  doc.setTextColor(...COLORS.dark);
  doc.text(caseStudies.title, MARGIN, y + 10);
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.mutedText);
  doc.text(caseStudies.subtitle, MARGIN, y + 18);

  y += 32;
  const csW = (CONTENT_W - 20) / 3;
  caseStudies.items.forEach((cs, i) => {
    const cx = MARGIN + i * (csW + 10);

    doc.setFillColor(...COLORS.lightBg);
    doc.roundedRect(cx, y, csW, 90, 2, 2, "F");

    // Industry badge
    doc.setFillColor(...COLORS.teal);
    doc.roundedRect(cx + 6, y + 6, doc.getTextWidth(cs.industry) * 0.35 + 10, 7, 1, 1, "F");
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.white);
    doc.text(cs.industry, cx + 11, y + 11);

    // Title
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.dark);
    doc.text(cs.title, cx + 6, y + 24);

    // Sections
    const sections = [
      { label: "Problem:", text: cs.problem },
      { label: "Approach:", text: cs.approach },
      { label: "Result:", text: cs.result },
    ];

    let sy = y + 33;
    sections.forEach((s) => {
      doc.setFontSize(7);
      doc.setTextColor(...COLORS.teal);
      doc.text(s.label, cx + 6, sy);
      doc.setTextColor(...COLORS.darkText);
      const lines = doc.splitTextToSize(s.text, csW - 14);
      doc.text(lines, cx + 6, sy + 5);
      sy += lines.length * 4 + 8;
    });
  });
  addSlideNumber(doc, slideNum, totalSlides);

  // ===== SLIDE 8: CTA =====
  doc.addPage();
  slideNum++;
  doc.setFillColor(...COLORS.dark);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");
  doc.setFillColor(...COLORS.teal);
  doc.rect(0, 0, PAGE_W, 8, "F");

  doc.setFontSize(32);
  doc.setTextColor(...COLORS.white);
  doc.text("Ready to get started?", PAGE_W / 2, PAGE_H / 2 - 25, { align: "center" });

  doc.setFontSize(14);
  doc.setTextColor(180, 190, 200);
  doc.text("Let's build systems that match how you actually operate.", PAGE_W / 2, PAGE_H / 2 - 5, { align: "center" });

  // CTA button shape
  const btnW = 70;
  const btnH = 12;
  doc.setFillColor(...COLORS.teal);
  doc.roundedRect(PAGE_W / 2 - btnW / 2, PAGE_H / 2 + 15, btnW, btnH, 2, 2, "F");
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.white);
  doc.text(siteConfig.cta.primary, PAGE_W / 2, PAGE_H / 2 + 23, { align: "center" });

  // Contact
  doc.setFontSize(10);
  doc.setTextColor(...COLORS.teal);
  doc.text(siteConfig.contact.email, PAGE_W / 2, PAGE_H / 2 + 45, { align: "center" });

  addSlideNumber(doc, slideNum, totalSlides);

  // Save
  doc.save("Counter-Code-Company-Overview.pdf");
}
