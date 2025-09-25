import { useCallback, useState } from "react";
import {
  ReactFlow,
  Background,
  addEdge,
  useNodesState,
  useEdgesState,
  type OnConnect,
  type Node,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import { initialNodes, nodeTypes } from "./nodes";
import { initialEdges, edgeTypes } from "./edges";
import { RunButton } from "./components/RunButton";
import { RunReportPanel } from "./components/RunReportPanel";
import { Logo } from "./components/Logo";

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [runResults, setRunResults] = useState<string[]>([]);

  const onConnect: OnConnect = useCallback(
    (connection) => setEdges((edges) => addEdge(connection, edges)),
    [setEdges]
  );

  const executeFlow = async () => {
    setIsRunning(true);
    setRunResults([]);
    const results: string[] = [];

    try {
      // Step 1: Execute YouTube Transcript Node
      const youtubeNode = nodes.find(n => n.id === "a");
      if (youtubeNode?.data.videoLink && youtubeNode.data.func) {
        results.push("🎬 Fetching YouTube transcript...");
        setRunResults([...results]);
        
        const transcript = await youtubeNode.data.func(youtubeNode.data.videoLink);
        
        setNodes((nds) =>
          nds.map((node) =>
            node.id === "a"
              ? { ...node, data: { ...node.data, videoTranscript: transcript } }
              : node
          )
        );
        
        results.push("✅ YouTube transcript fetched successfully");
        setRunResults([...results]);

        // Step 2: Execute AI Node
        const aiNode = nodes.find(n => n.id === "b");
        if (aiNode?.data.prompt && aiNode.data.func) {
          results.push("🤖 Generating AI response...");
          setRunResults([...results]);
          
          const aiResponse = await aiNode.data.func(aiNode.data.prompt, transcript);
          
          setNodes((nds) =>
            nds.map((node) =>
              node.id === "b"
                ? { ...node, data: { ...node.data, response: aiResponse } }
                : node
            )
          );
          
          results.push("✅ AI response generated successfully");
          setRunResults([...results]);

          // Step 3: Execute Output Node
          setNodes((nds) =>
            nds.map((node) =>
              node.id === "c"
                ? { ...node, data: { ...node.data, content: aiResponse } }
                : node
            )
          );
          
          results.push("📄 Output updated successfully");
          setRunResults([...results]);
        } else {
          results.push("❌ AI Node: Missing prompt");
          setRunResults([...results]);
        }
      } else {
        results.push("❌ YouTube Node: Missing video link");
        setRunResults([...results]);
      }
    } catch (error) {
      results.push(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setRunResults([...results]);
    } finally {
      setIsRunning(false);
    }
  };

  const handleRunFlow = () => {
    setIsPanelOpen(true);
    executeFlow();
  };

  return (
    <ReactFlow
      nodes={nodes}
      nodeTypes={nodeTypes}
      onNodesChange={onNodesChange}
      edges={edges}
      edgeTypes={edgeTypes}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      fitView
    >
      <Background />
      <Logo />
      <RunButton onRun={handleRunFlow} />
      <RunReportPanel
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        isRunning={isRunning}
        results={runResults}
      />
    </ReactFlow>
  );
}
