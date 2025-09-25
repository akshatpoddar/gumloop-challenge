import type { Node, BuiltInNode } from "@xyflow/react";

export type FunctionNode = Node<
  {
    label: string;
    func?: (input: any) => any;
    functionName: string;
  },
  "function-node"
>;

export type YouTubeTranscriptNode = Node<
  {
    label: string;
    videoLink: string;
    videoTranscript: string;
    func?: (videoLink: string) => Promise<string>;
  },
  "youtube-transcript-node"
>;

export type AINode = Node<
  {
    label: string;
    prompt: string;
    response: string;
    func?: (prompt: string, transcript: string) => Promise<string>;
  },
  "ai-node"
>;

export type OutputNode = Node<
  {
    label: string;
    content: string;
    func?: (content: string) => Promise<void>;
  },
  "output-node"
>;

export type AppNode = BuiltInNode | FunctionNode | YouTubeTranscriptNode | AINode | OutputNode;

