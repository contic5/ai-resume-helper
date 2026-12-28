//npm install docx

import { Document, HeadingLevel, Paragraph, TextRun } from "docx";

const doc = new Document({
  sections: [
    {
      children: [
        new Paragraph({
          text: "Project Summary",
          heading: HeadingLevel.HEADING_1,
        }),
        new Paragraph({
          children: [
            new TextRun("Generated with "),
            new TextRun({
              text: "TypeScript and docx",
              bold: true,
            }),
            new TextRun("."),
          ],
        }),
      ],
    },
  ],
});

//Browser Download

//import { Packer } from "docx";

async function downloadWordDoc() {
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.href = url;
  link.download = "document.docx";
  link.click();
  
  URL.revokeObjectURL(url);
}

//Node.JS Download
import * as fs from "fs";
import { Packer } from "docx";

async function saveWordDoc() {
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync("document.docx", buffer);
}