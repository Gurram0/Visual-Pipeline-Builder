
import { useState, useEffect } from 'react';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

export const ProcessNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [processType, setProcessType] = useState(data?.processType || 'sum');
  const [description, setDescription] = useState(data?.description || '');

  useEffect(() => {
    if (data?.processType !== undefined && data.processType !== processType) {
      setProcessType(data.processType);
    }
    if (data?.description !== undefined && data.description !== description) {
      setDescription(data.description);
    }
  }, [data?.processType, data?.description]);

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setProcessType(value);
    updateNodeField(id, 'processType', value);
  };

  const handleDescriptionChange = (e) => {
    const value = e.target.value;
    setDescription(value);
    updateNodeField(id, 'description', value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Process"
      className="process-node"
      inputHandles={[
        { id: `${id}-data`, name: 'data' }
      ]}
      outputHandles={[
        { id: `${id}-result`, name: 'result' }
      ]}
    >
      <label>
        Process Type:
        <select value={processType} onChange={handleTypeChange}>
          <option value="sum">Sum</option>
          <option value="average">Average</option>
          <option value="max">Maximum</option>
          <option value="min">Minimum</option>
          <option value="count">Count</option>
        </select>
      </label>
      <label>
        Description:
        <input
          type="text"
          value={description}
          onChange={handleDescriptionChange}
          placeholder="Process description"
        />
      </label>
    </BaseNode>
  );
}

