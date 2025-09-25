import { Handle, Position } from "@xyflow/react";
import { useState } from "react";
import {useReactFlow} from "@xyflow/react";
import { Supadata } from '@supadata/js';

export const YouTubeTranscriptNodeComponent = () => {

  const [videoLink, setVideoLink] = useState("");
  const { updateNodeData } = useReactFlow();
  const supadata = new Supadata({
    apiKey: import.meta.env.VITE_SUPADATA_API_KEY,
  });

  const onChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    setVideoLink(evt.target.value);
  }

  const onSubmit = async (evt: React.MouseEvent<HTMLButtonElement>) => {
    evt.preventDefault();
    const id = "a";
    const videoTranscript = await getVideoTranscript(videoLink);
    updateNodeData(id, {videoLink: videoLink, videoTranscript: videoTranscript});
  };

  const getVideoTranscript = async (videoLink: string) => {
    const transcriptResult = await supadata.transcript({
      url: videoLink,
      lang: 'en',
      text: true,
      mode: 'auto' // 'native', 'auto', or 'generate'
    });
    console.log(transcriptResult);
    console.log("YOUTUBE TRANSCRIPT: " + transcriptResult.content);
    return transcriptResult.content;
  }
    
  return (
    <div className="text-updater-node">
      <div style={divStyle}>
        <h1 style={h1Style}>YouTube Transcript Node</h1>
        <label style={labelStyle} htmlFor="text">Video Link:</label>
        <input style ={inputStyle} id="text" value={videoLink} name="text" onChange={onChange} className="nodrag" />
        <button style={buttonStyle} id="submit" name="submit" type="submit" className="nodrag" onClick={onSubmit}>Submit</button>
      </div>
      <Handle type="target" position={Position.Top} id="aa"/>
      <Handle type="source" position={Position.Bottom} id="ba"/>
    </div>
  );    
};

const buttonStyle = {
  borderRadius: "5px",
  border: "1px solid #000",
  padding: "0 5px",
  fontSize: "12px",
  marginBottom: "10px",
}
const h1Style = {
  fontSize: "16px",
  fontWeight: "bold",
  marginBottom: "5px",
};  

const labelStyle = {
  fontSize: "12px",
  fontWeight: "bold",
  marginBottom: "5px",
};  

const inputStyle = {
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