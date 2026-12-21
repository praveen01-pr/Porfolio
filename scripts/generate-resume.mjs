import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

async function generateResumePdf() {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([612, 792]); // US Letter
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  const marginX = 46;
  const contentWidth = 612 - marginX * 2;
  let y = 752;

  const dark = rgb(0.09, 0.09, 0.09);
  const muted = rgb(0.35, 0.35, 0.38);
  const accent = rgb(0.2, 0.25, 0.55);
  const rule = rgb(0.82, 0.84, 0.88);

  function wrapLines(text, font, size, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawSectionHeader(title) {
    y -= 12;
    page.drawText(title, {
      x: marginX,
      y,
      size: 9.5,
      font: fontBold,
      color: accent,
    });
    y -= 4;
    page.drawLine({
      start: { x: marginX, y },
      end: { x: marginX + contentWidth, y },
      thickness: 0.7,
      color: rule,
    });
    y -= 12;
  }

  function drawWrapped(text, { font = fontRegular, size = 9, color = dark, indent = 0, lineGap = 12 } = {}) {
    const lines = wrapLines(text, font, size, contentWidth - indent);
    for (const line of lines) {
      page.drawText(line, {
        x: marginX + indent,
        y,
        size,
        font,
        color,
      });
      y -= lineGap;
    }
  }

  function drawBullet(text) {
    page.drawText("•", {
      x: marginX + 6,
      y,
      size: 9,
      font: fontBold,
      color: muted,
    });
    drawWrapped(text, { indent: 16, size: 8.75, lineGap: 11.2 });
  }

  // Header
  const name = "R. Praveen Prakash";
  const nameSize = 18;
  const nameW = fontBold.widthOfTextAtSize(name, nameSize);
  page.drawText(name, {
    x: (612 - nameW) / 2,
    y,
    size: nameSize,
    font: fontBold,
    color: dark,
  });
  y -= 15;

  const contact =
    "Hyderabad, India | +91 9963983504 | ryakalapraveen4@gmail.com | linkedin.com/in/praveenprakash04 | github.com/praveen01-pr";
  const contactSize = 8.2;
  const contactW = fontRegular.widthOfTextAtSize(contact, contactSize);
  page.drawText(contact, {
    x: (612 - contactW) / 2,
    y,
    size: contactSize,
    font: fontRegular,
    color: muted,
  });
  y -= 6;

  // Summary
  drawSectionHeader("SUMMARY");
  drawWrapped(
    "Junior Software Developer with a strong foundation in full-stack development, data structures, and problem solving. Experienced in building web applications using React, Spring Boot, and Flask, integrating RESTful APIs, and working with relational and NoSQL databases. Skilled in Python, Java, and JavaScript with hands-on exposure to Agile development, debugging, and collaborative software delivery.",
    { size: 8.8, lineGap: 11.5 }
  );

  // Technical Skills
  drawSectionHeader("TECHNICAL SKILLS");
  const skillRows = [
    ["Languages:", "Python, Java, JavaScript, SQL, HTML, CSS"],
    ["Frameworks & Libraries:", "React, Spring Boot, Flask, REST APIs"],
    ["Databases:", "MySQL, MongoDB"],
    [
      "Data & Analysis:",
      "Data Analysis, Data Cleaning, Exploratory Data Analysis (EDA), Pandas, NumPy, Tableau, Matplotlib",
    ],
    [
      "Tools & Practices:",
      "Git, GitHub, VS Code, SDLC, Agile Development, Debugging & Optimization, Problem Solving",
    ],
  ];
  for (const [label, value] of skillRows) {
    const labelW = fontBold.widthOfTextAtSize(`${label} `, 8.75);
    page.drawText(label, { x: marginX, y, size: 8.75, font: fontBold, color: dark });
    const lines = wrapLines(value, fontRegular, 8.75, contentWidth - labelW);
    lines.forEach((line, idx) => {
      page.drawText(line, {
        x: idx === 0 ? marginX + labelW : marginX,
        y,
        size: 8.75,
        font: fontRegular,
        color: dark,
      });
      y -= 11.3;
    });
  }

  // Experience
  drawSectionHeader("EXPERIENCE");
  const expTitle = "Data Analyst Intern — GPA for Educational Services";
  const expDate = "Aug 2025 – Jan 2026";
  page.drawText(expTitle, { x: marginX, y, size: 9.2, font: fontBold, color: dark });
  const expDateW = fontItalic.widthOfTextAtSize(expDate, 8.6);
  page.drawText(expDate, {
    x: marginX + contentWidth - expDateW,
    y,
    size: 8.6,
    font: fontItalic,
    color: muted,
  });
  y -= 12;
  drawBullet(
    "Designed and developed interactive dashboards to track key performance indicators (KPIs), enabling data-driven decision making"
  );
  drawBullet(
    "Automated data processing and reporting workflows using Python, reducing manual effort and improving efficiency"
  );
  drawBullet(
    "Collaborated with cross-functional teams to build web-based reporting solutions for real-time insights"
  );
  drawBullet(
    "Performed data validation and testing to ensure accuracy, consistency, and reliability of datasets"
  );

  // Projects
  drawSectionHeader("PROJECTS");

  const projects = [
    {
      title: "Image Captioning Web App",
      stack: "Python, Flask, PyTorch, Hugging Face",
      link: "GitHub: github.com/praveen01-pr/ImageCaption",
      bullets: [
        "Built a Flask web app where users upload an image and get a generated caption, with file type and size checks and clear error messages.",
        "Fine-tuned a ViT-GPT2 model with LoRA (PEFT) on the Flickr30k dataset using PyTorch and Hugging Face, fitting training on a 4 GB GPU with fp16, gradient checkpointing and gradient accumulation.",
        "Lets the user switch between the fine-tuned model and a pre-trained BLIP model, with a fallback if one fails to load.",
        "Wrote the data preparation and evaluation scripts (SacreBLEU, ROUGE-L) and built the HTML, CSS and JavaScript frontend with drag and drop upload.",
      ],
    },
    {
      title: "PG Made Eazy — Full-Stack Web Application",
      stack: "React, Spring Boot, MongoDB",
      bullets: [
        "Developed a full-stack PG (paying-guest) accommodation booking platform with a responsive React frontend and a Spring Boot backend.",
        "Designed and implemented RESTful APIs to handle booking and user account operations, connecting the frontend and backend services.",
        "Modeled and managed application data using MongoDB, including schema design for listings, users, and bookings.",
        "Tested and debugged application features end-to-end to ensure reliable functionality across the booking flow.",
      ],
    },
    {
      title: "YouTube Analytics Dashboard",
      stack: "Python, Tableau",
      bullets: [
        "Developed dashboards in Tableau to analyze YouTube performance metrics such as views and engagement.",
        "Processed and cleaned datasets using Python to extract meaningful insights from raw analytics data.",
        "Automated recurring reporting workflows to improve efficiency and reduce manual effort.",
      ],
    },
  ];

  for (const proj of projects) {
    page.drawText(proj.title, { x: marginX, y, size: 9.2, font: fontBold, color: dark });
    const stackW = fontItalic.widthOfTextAtSize(proj.stack, 8.5);
    page.drawText(proj.stack, {
      x: marginX + contentWidth - stackW,
      y,
      size: 8.5,
      font: fontItalic,
      color: muted,
    });
    y -= 11.5;
    if (proj.link) {
      page.drawText(proj.link, { x: marginX, y, size: 8.3, font: fontItalic, color: accent });
      y -= 11;
    }
    for (const b of proj.bullets) {
      drawBullet(b);
    }
    y -= 3;
  }

  // Education
  drawSectionHeader("EDUCATION");
  const eduTitle = "Malla Reddy University, Hyderabad, India";
  const eduDate = "2022 – 2026";
  page.drawText(eduTitle, { x: marginX, y, size: 9.2, font: fontBold, color: dark });
  const eduDateW = fontItalic.widthOfTextAtSize(eduDate, 8.6);
  page.drawText(eduDate, {
    x: marginX + contentWidth - eduDateW,
    y,
    size: 8.6,
    font: fontItalic,
    color: muted,
  });
  y -= 11.5;
  page.drawText("B.Tech in Computer Science (Data Science) — CGPA: 8.7", {
    x: marginX,
    y,
    size: 8.8,
    font: fontRegular,
    color: dark,
  });
  y -= 8;

  // Certifications
  drawSectionHeader("CERTIFICATIONS");
  drawBullet("Data Analytics Job Simulation — Deloitte (Forage)");
  drawBullet("Data Analytics — IBM");
  drawBullet("NPTEL — Design and Analysis of Algorithms");

  // Leadership & Achievements
  drawSectionHeader("LEADERSHIP & ACHIEVEMENTS");
  drawBullet(
    "Secretary, University Technical Club — organized technical events, workshops, and student participation."
  );
  drawBullet(
    "Board Member, University Hackathon — contributed to planning, evaluation, and event execution."
  );

  // Languages
  drawSectionHeader("LANGUAGES");
  page.drawText("Telugu, English, Hindi", {
    x: marginX,
    y,
    size: 8.8,
    font: fontRegular,
    color: dark,
  });

  const outPath = resolve(process.cwd(), "public", "R_Praveen_Prakash_Resume.pdf");
  mkdirSync(dirname(outPath), { recursive: true });
  const pdfBytes = await pdfDoc.save();
  writeFileSync(outPath, pdfBytes);
  console.log(`Generated resume PDF (${pdfBytes.length} bytes) at ${outPath}, final y=${y.toFixed(1)}`);
}

generateResumePdf().catch((err) => {
  console.error(err);
  process.exit(1);
});
