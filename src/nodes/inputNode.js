import { useState, useEffect } from 'react';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  
  // Default name based on node ID
  const defaultName = id.replace('customInput-', 'input_');
  const [currName, setCurrName] = useState(data?.inputName || defaultName);
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  // Sync with store
  useEffect(() => {
    if (data?.inputName !== undefined && data.inputName !== currName) {
      setCurrName(data.inputName);
    }
    if (data?.inputType !== undefined && data.inputType !== inputType) {
      setInputType(data.inputType);
    }
  }, [data?.inputName, data?.inputType]);

  const handleNameChange = (e) => {
    const value = e.target.value;
    setCurrName(value);
    updateNodeField(id, 'inputName', value);
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setInputType(value);
    updateNodeField(id, 'inputType', value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Input"
      className="input-node"
      outputHandles={[
        { id: `${id}-value`, name: 'value' }
      ]}
    >
        <label>
          Name:
          <input 
            type="text" 
            value={currName} 
            onChange={handleNameChange} 
          placeholder="Enter input name"
          />
        </label>
        <label>
          Type:
          <select value={inputType} onChange={handleTypeChange}>
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
    </BaseNode>
  );
}
