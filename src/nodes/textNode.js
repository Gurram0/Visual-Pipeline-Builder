import { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

// Find all {{variable}} patterns in the text
const extractVariables = (text) => {
  if (!text) return [];
  
  const pattern = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const found = [];
  let match;
  
  while ((match = pattern.exec(text)) !== null) {
    const name = match[1].trim();
    if (name && !found.includes(name)) {
      found.push(name);
    }
  }
  
  return found;
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // Sync with store
  useEffect(() => {
    if (data?.text !== undefined && data.text !== currText) {
      setCurrText(data.text);
    }
  }, [data?.text]);

  const updateNodeField = useStore((state) => state.updateNodeField);

  // Extract variables whenever text changes
  useEffect(() => {
    const extractedVars = extractVariables(currText);
    setVariables(extractedVars);
    
    // Update store
    updateNodeField(id, 'text', currText);
    updateNodeField(id, 'variables', extractedVars);
  }, [currText, id, updateNodeField]);

  const handleTextChange = (e) => {
    const value = e.target.value;
    setCurrText(value);
    
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  // Adjust node height based on content
  const MIN_HEIGHT = 80;
  const HEADER = 40;
  const PADDING = 24;
  const textHeight = textareaRef.current ? Math.max(40, textareaRef.current.scrollHeight) : 40;
  const varSpace = variables.length * 30; // room for variable handles
  
  const calculatedHeight = Math.max(
    MIN_HEIGHT,
    HEADER + textHeight + varSpace + PADDING
  );

  // Create input handles for each variable
  const inputHandles = variables.map((varName, index) => ({
    id: `${id}-${varName}`,
    name: varName,
    style: { 
      top: `${(index * 30) + 15}px` 
    }
  }));

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      className="text-node"
      inputHandles={inputHandles}
      outputHandles={[
        { id: `${id}-output`, name: 'output' }
      ]}
      style={{ minHeight: `${calculatedHeight}px`, height: 'auto' }}
    >
        <label>
          Text:
        <textarea
          ref={textareaRef}
            value={currText} 
            onChange={handleTextChange} 
          placeholder="Enter text with {{variables}}"
          rows={2}
          style={{
            minHeight: '40px',
            resize: 'vertical',
            fontFamily: 'inherit',
            width: '100%'
          }}
          />
        </label>
      {variables.length > 0 && (
        <div style={{ 
          fontSize: '10px', 
          opacity: 0.7, 
          marginTop: '4px',
          padding: '4px',
          background: 'rgba(0, 0, 0, 0.1)',
          borderRadius: '4px'
        }}>
          Variables: {variables.join(', ')}
      </div>
      )}
    </BaseNode>
  );
}
