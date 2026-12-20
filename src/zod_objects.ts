import { z } from "zod";

export const WorkoutSegments = z.object({
  name: z.string().describe("The name of the workout"),
  difficulty: z.int().describe("How difficult the workout is").min(1).max(10),
  segments: z.array(z.string()).describe("The segments that are part of this workout."),
});