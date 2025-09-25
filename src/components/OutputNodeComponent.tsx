import { Handle, Position } from "@xyflow/react";
import { useState, useEffect } from "react";
import { useNodesData, useReactFlow } from "@xyflow/react";
import ReactMarkdown from "react-markdown";

export const OutputNodeComponent = () => {

  
  const { updateNodeData } = useReactFlow();
  const nodeData = useNodesData("b");
  const response = nodeData!.data.response;
  const [content, setContent] = useState(response);

  useEffect(() => {
    setContent(response);
    updateNodeData("c", {content: response});
  }, [response]);
    
  
  return (
      <div className="text-updater-node">
        <div style={divStyle}>
        <h1 style={h1Style}>Output Node</h1>
          <div style={markdownContainerStyle}>
            {content ? (
              <ReactMarkdown>{content as string}</ReactMarkdown>
            ) : (
              <div style={placeholderStyle}>
              </div>
            )}
          </div>
        </div>
        <Handle type="target" position={Position.Top} id="ba"/>
      </div>
    );    
};

const h1Style = {
  fontSize: "16px",
  fontWeight: "bold",
  marginBottom: "5px",
};  

const paragraphStyle = {
  verticalAlign: "top",
  borderRadius: "5px",
  border: "1px solid #000",
  padding: "0 5px",
  fontSize: "12px",
  marginBottom: "10px",
  height: "100%",
  width: "500px",
}

const markdownContainerStyle = {
  minHeight: "200px",
  minWidth: "400px",
  border: "1px solid #ddd",
  borderRadius: "5px",
  padding: "15px",
  backgroundColor: "#fafafa",
  fontSize: "14px",
  lineHeight: "1.5",
};

const placeholderStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: "200px",
  color: "#999",
  fontStyle: "italic",
  fontSize: "14px",
};

const divStyle = {
  display: "flex",
  flexDirection: "column" as const,
  border: "1px solid #ccc",
  borderRadius: "5px",
  padding: "20px",
};