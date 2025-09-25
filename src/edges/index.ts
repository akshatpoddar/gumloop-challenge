import type { Edge, EdgeTypes } from '@xyflow/react';

export const initialEdges: Edge[] = [
  { id: 'step1-step2', source: 'a', target: 'b',  animated: true },
  { id: 'step2-step3', source: 'b', target: 'c',animated: true },
];

export const edgeTypes = {
  // Add your custom edge types here!
} satisfies EdgeTypes;
