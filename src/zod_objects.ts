import { z } from "zod";

export const WorkoutSegments = z.object({
  name: z.string().describe("The name of the workout"),
  difficulty: z.int().describe("How difficult the workout is").min(1).max(10),
  segments: z.array(z.string()).describe("The segments that are part of this workout."),
});

const ResumeSection=z.object({
  name: z.string().describe("The name of the section"),
  strength:z.number().describe("How strong this section is for the job").min(1).max(10),
  feedback: z.string().describe("Feedback on the resume section"),
  original_text: z.string().describe("The original text for this resume section"),
  improved_version: z.string().describe("An improved version of the resume section")
})

export const ResumeAdvice=z.object({
  resume_sections: z.array(ResumeSection),
  strength:z.number().describe("How strong my resume is for the job").min(1).max(10),
  feedback: z.string().describe("Feedback on the resume"),
});
