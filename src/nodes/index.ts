import type { NodeTypes } from "@xyflow/react";
import { Supadata } from '@supadata/js';
import { OpenAI } from "openai";

import { AppNode } from "./types";
import { YouTubeTranscriptNodeComponent } from "../components/YouTubeTranscriptNodeComponent";
import { AINodeComponent } from "../components/AINodeComponent";
import { OutputNodeComponent } from "../components/OutputNodeComponent";

// Execution functions for each node type
const getVideoTranscript = async (videoLink: string): Promise<string> => {
  const supadata = new Supadata({
    apiKey: import.meta.env.VITE_SUPADATA_API_KEY,
  });
  
  const transcriptResult = await supadata.transcript({
    url: videoLink,
    lang: 'en',
    text: true,
    mode: 'auto'
  });
  
  return transcriptResult?.result?.text || "";
};

const generateAIResponse = async (prompt: string, transcript: string): Promise<string> => {
  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPEN_AI_API_KEY,
    dangerouslyAllowBrowser: true 
  });
  
  const response = await openai.responses.create({
    model: "gpt-4o-mini",
    input: prompt + "\n\n" + transcript,
  });
  
  return response.output_text || "";
};

const processOutput = async (content: string): Promise<void> => {
  // Output processing logic (if needed)
  console.log("Processing output:", content);
};

export const initialNodes: AppNode[] = [
  {
    id: "a",
    type: "youtube-transcript-node",
    position: { x: 0, y: 0 },
    data: { 
      label: "step 1", 
      videoLink: "", 
      videoTranscript: "",
      func: getVideoTranscript
    },
  },
  { 
    id: "b", 
    type: "ai-node",
    position: { x: 200, y: 150 }, 
    data: { 
      label: "step 2", 
      prompt: "", 
      response: "",
      func: generateAIResponse
    } 
  },
  {
    id: "c",
    type: "output-node",
    position: { x: 0, y: 500 },
    data: { 
      label: "step 3", 
      content: "",
      func: processOutput
    },
  },
];

export const nodeTypes = {
  // Add any of your custom nodes here!
  "youtube-transcript-node": YouTubeTranscriptNodeComponent,
  "ai-node": AINodeComponent,
  "output-node": OutputNodeComponent,

} satisfies NodeTypes;
