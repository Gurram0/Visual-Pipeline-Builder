
import { useState, useEffect } from 'react';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  // Sync with store
  useEffect(() => {
    if (data?.outputName !== undefined && data.outputName !== currName) {
      setCurrName(data.outputName);
    }
    if (data?.outputType !== undefined && data.outputType !== outputType) {
      setOutputType(data.outputType);
    }
  }, [data?.outputName, data?.outputType]);

  const handleNameChange = (e) => {
    const value = e.target.value;
    setCurrName(value);
    updateNodeField(id, 'outputName', value);
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setOutputType(value);
    updateNodeField(id, 'outputType', value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      className="output-node"
      inputHandles={[
        { id: `${id}-value`, name: 'value' }
      ]}
    >
      <label>
        Name:
        <input 
          type="text" 
          value={currName} 
          onChange={handleNameChange} 
          placeholder="Enter output name"
        />
      </label>
      <label>
        Type:
        <select value={outputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </label>
    </BaseNode>
  );
}
