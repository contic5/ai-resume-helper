
import { z } from "zod";
import { ResumeAdvice } from "./zod_objects";

function handle_response(response:any)
{
  let results=document.getElementById("results") as HTMLElement;
  results.innerHTML="";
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
  const response=data.response;
  const json_response=JSON.parse(response);
  console.log(json_response);
  handle_response(json_response);
}
export function handle_submit()
{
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

}
setup();