/// <reference types="node" />

import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";

const client = new OpenAI({
  apiKey: globalThis.process.env.OPENAI_API_KEY,
});

export default async function handler(req: any, res: any) 
{
    if (req.method !== "POST") 
    {
        return res.status(405).json({
        error: "Method not allowed",
        });
    }

    try 
    {
        const prompt=req.body.prompt;
        console.log("Prompt");
        console.log(prompt);

        const json_format=req.body.json_format;
        console.log("Text Format");
        console.log(json_format);

        const zod_format = z.fromJSONSchema(json_format);
        console.log("Zod Format");
        console.log(zod_format);

        if (!prompt) {
        return res.status(400).json({
            error: "Missing prompt",
        });
        }

        const response =await client.responses.parse({
        model: "gpt-6-luna",
        input: prompt,
        text: {
            format: zodTextFormat(zod_format,"output_format")
        },
        });

        res.status(200).json({
        response: response.output_text,
        });
    } 
    catch (error) 
    {
        console.error(error);

        res.status(500).json({
        error: "Failed to contact OpenAI",
        });
    }
}