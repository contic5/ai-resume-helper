
import { z } from "zod";
import { ResumeAdvice } from "./zod_objects";
//import { Document, HeadingLevel, Paragraph, TextRun,Packer } from "docx";
import { download_data } from "./download_data";
import HtmlToDocx from "@turbodocx/html-to-docx";

const svg_text=`<svg class="accordion-icon" xmlns="www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>`;

/*function create_section(header_text:string,paragragphs=[])
{
  let paragraph_children=[];

  paragraph_children.push(new Paragraph({text:header_text,heading: HeadingLevel.HEADING_1,}),)
  let section={
    properties:{},
    children:paragraph_children
  }
  return section;
}*/
export async function download_results()
{
  /*let document_sections:any[]=[];
  document_sections.push(create_section("Results"));
  let results_doc=new Document({sections:document_sections});
  */

  let results_doc=await HtmlToDocx(document.getElementById("results")!.outerHTML);
  const blob = results_doc instanceof Blob
  ? results_doc
  : new Blob([new Uint8Array(results_doc)]);
  download_data("TEST.docx", blob);
}
function handle_response(response:any)
{
  let results_div=document.getElementById("results") as HTMLElement;
  results_div.innerHTML="";

  let strength_h3=document.createElement("h3");
  results_div.appendChild(strength_h3);
  strength_h3.innerHTML=`Resume Strength: ${response.strength}/10`;
  
  let feedback_p=document.createElement("p");
  results_div.appendChild(feedback_p);
  feedback_p.innerHTML=response.feedback;

  let accordion_div=document.createElement("div");
  results_div.appendChild(accordion_div);
  accordion_div.classList.add("accordion");

  let section_number=1;
  for(let resume_section of response.resume_sections)
  {
    let accordion_item=document.createElement("details");
    accordion_div.appendChild(accordion_item);
    accordion_item.classList.add("accordion-item");

    let accordion_header=document.createElement("summary");
    accordion_item.appendChild(accordion_header);
    accordion_header.classList.add("accordion-header");
    accordion_header.innerHTML=resume_section.name+svg_text;

    let accordion_body=document.createElement("div");
    accordion_item.appendChild(accordion_body);
    accordion_body.classList.add("accordion-body");

    let section_strength_h4=document.createElement("h4");
    accordion_body.appendChild(section_strength_h4);
    section_strength_h4.innerHTML=`Strength ${resume_section.strength}/10`;
  
    let attributes_div=document.createElement("div");
    accordion_body.appendChild(attributes_div);
    attributes_div.classList.add("attributes_div");
    attributes_div.classList.add("row");

    //Original Text Div
    let original_text_div=document.createElement("div");
    attributes_div.appendChild(original_text_div);
    original_text_div.classList.add("col");

    let original_text_h4=document.createElement("h4");
    original_text_div.appendChild(original_text_h4);
    original_text_h4.innerHTML="Original";

    const original_text_parts=resume_section.original_text.split("•");

    let original_text_p=document.createElement("p");
    original_text_div.appendChild(original_text_p);
    original_text_p.innerHTML=original_text_parts[0];

    let original_text_ul=document.createElement("ul");
    original_text_div.appendChild(original_text_ul);
    original_text_ul.classList.add("list-group");

    for(let i=1;i<original_text_parts.length;i++)
    {
      let original_text_li=document.createElement("li");
      original_text_ul.appendChild(original_text_li);
      original_text_li.classList.add("list-group-item");
      original_text_li.innerHTML=original_text_parts[i];
    }
  
    //Feedback Text Div
    let feedback_div=document.createElement("div");
    attributes_div.appendChild(feedback_div);
    feedback_div.classList.add("col");

    let feedback_h4=document.createElement("h4");
    feedback_div.appendChild(feedback_h4);
    feedback_h4.innerHTML="Feedback";

    let feedback_p=document.createElement("p");
    feedback_div.appendChild(feedback_p);
    feedback_p.innerHTML=resume_section.feedback;

    //Improved Div
    let improved_version_div=document.createElement("div");
    attributes_div.appendChild(improved_version_div);
    improved_version_div.classList.add("col");

    let improved_version_h4=document.createElement("h4");
    improved_version_div.appendChild(improved_version_h4);
    improved_version_h4.innerHTML="Improved Version";

    const improved_version_parts=resume_section.improved_version.split("•");
    console.log(improved_version_parts);

    let improved_version_p=document.createElement("p");
    improved_version_div.appendChild(improved_version_p);
    improved_version_p.innerHTML=improved_version_parts[0];

    let improved_version_ul=document.createElement("ul");
    improved_version_div.appendChild(improved_version_ul);
    improved_version_ul.classList.add("list-group");

    for(let i=1;i<improved_version_parts.length;i++)
    {
      let improved_version_li=document.createElement("li");
      improved_version_ul.appendChild(improved_version_li);
      improved_version_li.classList.add("list-group-item");
      improved_version_li.innerHTML=improved_version_parts[i];
    }

    section_number+=1;
  }
}
async function askOpenAI(prompt:string) 
{
  const result = await fetch("/api/openai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt:prompt,
      json_format:z.toJSONSchema(ResumeAdvice.strict())
    }),
  });

  const data = await result.json();
  const unprepared_response=data.response;
  response=JSON.parse(unprepared_response);
  console.log(response);
  document.getElementById("loading_element")!.innerHTML="";
  handle_response(response);
}
export function handle_submit()
{

  document.getElementById("loading_element")!.innerHTML=`<div class="spinner-border" role="status">
  <span class="sr-only"></span>
  </div>`;

  const resume_element=document.getElementById("resume") as HTMLTextAreaElement;
  const resume=resume_element.value;

  const target_job_description_element=document.getElementById("target_job_description") as HTMLTextAreaElement;
  const target_job_description=target_job_description_element.value;

  let prompt=`
  Provide feedback on my resume for this job
  My Resume: ${resume}
  Target Job Description: ${target_job_description}
  `;

  //Clean left text of prompt
  prompt=prompt.split(/\r?\n/)
  .map(line => line.trimStart())
  .join('\n');

  console.log(prompt);
  askOpenAI(prompt);
}
async function setup()
{
  const resume_fetch=await fetch("/my_resume.txt");
  const resume=await resume_fetch.text();
  (document.getElementById("resume") as HTMLTextAreaElement).value =resume;

  const sample_job_description_fetch=await fetch("/sample_job_description.txt");
  const sample_job_description=await sample_job_description_fetch.text();
  (document.getElementById("target_job_description") as HTMLTextAreaElement).value =sample_job_description;

  const sample_response_fetch=await fetch("/sample_response.json");
  response=await sample_response_fetch.json();
  handle_response(response);
}
let response=null;
setup();