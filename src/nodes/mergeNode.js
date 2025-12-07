
import { useState, useEffect } from 'react';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [mergeStrategy, setMergeStrategy] = useState(data?.mergeStrategy || 'concat');
  const [separator, setSeparator] = useState(data?.separator || ',');

  useEffect(() => {
    if (data?.mergeStrategy !== undefined && data.mergeStrategy !== mergeStrategy) {
      setMergeStrategy(data.mergeStrategy);
    }
    if (data?.separator !== undefined && data.separator !== separator) {
      setSeparator(data.separator);
    }
  }, [data?.mergeStrategy, data?.separator]);

  const handleStrategyChange = (e) => {
    const value = e.target.value;
    setMergeStrategy(value);
    updateNodeField(id, 'mergeStrategy', value);
  };

  const handleSeparatorChange = (e) => {
    const value = e.target.value;
    setSeparator(value);
    updateNodeField(id, 'separator', value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Merge"
      className="process-node"
      inputHandles={[
        { id: `${id}-input1`, name: 'input1', style: { top: '25%' } },
        { id: `${id}-input2`, name: 'input2', style: { top: '50%' } },
        { id: `${id}-input3`, name: 'input3', style: { top: '75%' } }
      ]}
      outputHandles={[
        { id: `${id}-merged`, name: 'merged' }
      ]}
    >
      <label>
        Merge Strategy:
        <select value={mergeStrategy} onChange={handleStrategyChange}>
          <option value="concat">Concatenate</option>
          <option value="union">Union</option>
          <option value="intersection">Intersection</option>
          <option value="zip">Zip</option>
        </select>
      </label>
      {mergeStrategy === 'concat' && (
        <label>
          Separator:
          <input
            type="text"
            value={separator}
            onChange={handleSeparatorChange}
            placeholder="Separator"
            maxLength={1}
          />
        </label>
      )}
    </BaseNode>
  );
}

