import { useState, useEffect } from 'react';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [transformType, setTransformType] = useState(data?.transformType || 'uppercase');
  const [operation, setOperation] = useState(data?.operation || '');

  useEffect(() => {
    if (data?.transformType !== undefined && data.transformType !== transformType) {
      setTransformType(data.transformType);
    }
    if (data?.operation !== undefined && data.operation !== operation) {
      setOperation(data.operation);
    }
  }, [data?.transformType, data?.operation]);

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setTransformType(value);
    updateNodeField(id, 'transformType', value);
  };

  const handleOperationChange = (e) => {
    const value = e.target.value;
    setOperation(value);
    updateNodeField(id, 'operation', value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      className="transform-node"
      inputHandles={[
        { id: `${id}-input`, name: 'input' }
      ]}
      outputHandles={[
        { id: `${id}-transformed`, name: 'transformed' }
      ]}
    >
      <label>
        Transform Type:
        <select value={transformType} onChange={handleTypeChange}>
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="reverse">Reverse</option>
          <option value="trim">Trim</option>
          <option value="custom">Custom</option>
        </select>
      </label>
      {transformType === 'custom' && (
        <label>
          Custom Operation:
          <input
            type="text"
            value={operation}
            onChange={handleOperationChange}
            placeholder="Enter transformation"
          />
        </label>
      )}
    </BaseNode>
  );
}

