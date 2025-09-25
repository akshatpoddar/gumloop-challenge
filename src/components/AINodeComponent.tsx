import { Handle, Position } from "@xyflow/react";
import { useState } from "react";
import { useNodesData, useReactFlow } from "@xyflow/react";
import { OpenAI } from "openai";

export const AINodeComponent = () => {

  
  const { updateNodeData } = useReactFlow();
  const nodeData = useNodesData("a");
  const OPEN_AI_API_KEY = import.meta.env.VITE_OPEN_AI_API_KEY;
  const openai = new OpenAI({
    apiKey: OPEN_AI_API_KEY,
    dangerouslyAllowBrowser: true 
  });

  const [prompt, setPrompt] = useState("");

  const onSubmit = async (evt: React.MouseEvent<HTMLButtonElement>) => {
    evt.preventDefault();
    console.log("YOUTUBE TRANSCRIPT in AI NODE: " + nodeData!.data.videoTranscript);
    console.log(nodeData);
    const id = "b";
    const response = await openai.responses.create({
      model: "gpt-4o-mini",
      input: prompt + "\n\n" + nodeData!.data.videoTranscript,
    });

    console.log("AI RESPONSE: " + response.output_text);
    updateNodeData(id, {prompt: prompt, response: response.output_text});
  };
  
  return (
      <div className="text-updater-node">
        <div style={divStyle}>
          <h1 style={h1Style}>AI Node</h1>
          <label style={labelStyle} htmlFor="text">Prompt:</label>
          <textarea style ={inputStyle} id="text" value={prompt} name="text" onChange={(evt) => setPrompt(evt.target.value)} className="nodrag" rows={10} />
          <button style={buttonStyle} id="submit" name="submit" type="submit" className="nodrag" onClick={onSubmit}>Submit</button>
        </div>
        <Handle type="target" position={Position.Top} id="ba"/>
        <Handle type="source" position={Position.Bottom} id="bb"/>
      </div>
    );    
};

const h1Style = {
  fontSize: "16px",
  fontWeight: "bold",
  marginBottom: "5px",
};  

const buttonStyle = {
  borderRadius: "5px",
  border: "1px solid #000",
  padding: "0 5px",
  fontSize: "12px",
  marginBottom: "10px",
}

const labelStyle = {
  fontSize: "12px",
  fontWeight: "bold",
  marginBottom: "5px",
};  

const inputStyle = {
  verticalAlign: "top",
  borderRadius: "5px",
  border: "1px solid #000",
  padding: "0 5px",
  fontSize: "12px",
  marginBottom: "10px",
}

const divStyle = {
  display: "flex",
  flexDirection: "column" as const,
  border: "1px solid #ccc",
  borderRadius: "5px",
  padding: "10px",
};