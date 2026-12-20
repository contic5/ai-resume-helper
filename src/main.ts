
import { z } from "zod";
import { WorkoutSegments } from "./zod_objects";

function handle_response(response:any)
{
  let results=document.getElementById("results") as HTMLElement;
  results.innerHTML="";

  let workout_h1=document.createElement("h1");
  results.appendChild(workout_h1);
  workout_h1.innerHTML=response["name"];

  let difficulty_h2=document.createElement("h1");
  results.appendChild(difficulty_h2);
  difficulty_h2.innerHTML=`Difficulty: ${response["difficulty"]}/10`;

  let results_ul=document.createElement("ul");
  results.appendChild(results_ul);
  results_ul.classList.add("list-group");
  results_ul.innerHTML="";
  for(let segment of response["segments"])
  {
    let li=document.createElement("li");
    results_ul.appendChild(li);
    li.innerHTML=segment;
    li.classList.add("list-group-item");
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
      json_format:z.toJSONSchema(WorkoutSegments.strict())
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
  let exercise_description_element=document.getElementById("exercise_description") as HTMLInputElement;
  exercise_description=exercise_description_element.innerHTML;
  let prompt=`Divide this exercise into parts. 
  ${exercise_description}`;

  //Clean left text of prompt
  prompt=prompt.split(/\r?\n/)
  .map(line => line.trimStart())
  .join('\n');

  console.log(prompt);
  askOpenAI(prompt);
}
function setup()
{
  let exercise_description_element=document.getElementById("exercise_description") as HTMLInputElement;
  exercise_description_element.innerHTML=exercise_description;
}
let exercise_description=`30 Pushups
30 Situps
30 Legups
30 Squats`;
setup();