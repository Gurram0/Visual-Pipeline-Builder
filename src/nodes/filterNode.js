
import { useState, useEffect } from 'react';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [filterCondition, setFilterCondition] = useState(data?.filterCondition || 'equals');
  const [filterValue, setFilterValue] = useState(data?.filterValue || '');

  useEffect(() => {
    if (data?.filterCondition !== undefined && data.filterCondition !== filterCondition) {
      setFilterCondition(data.filterCondition);
    }
    if (data?.filterValue !== undefined && data.filterValue !== filterValue) {
      setFilterValue(data.filterValue);
    }
  }, [data?.filterCondition, data?.filterValue]);

  const handleConditionChange = (e) => {
    const value = e.target.value;
    setFilterCondition(value);
    updateNodeField(id, 'filterCondition', value);
  };

  const handleValueChange = (e) => {
    const value = e.target.value;
    setFilterValue(value);
    updateNodeField(id, 'filterValue', value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      className="filter-node"
      inputHandles={[
        { id: `${id}-data`, name: 'data' }
      ]}
      outputHandles={[
        { id: `${id}-filtered`, name: 'filtered' },
        { id: `${id}-rejected`, name: 'rejected' }
      ]}
    >
      <label>
        Condition:
        <select value={filterCondition} onChange={handleConditionChange}>
          <option value="equals">Equals</option>
          <option value="contains">Contains</option>
          <option value="greater">Greater Than</option>
          <option value="less">Less Than</option>
          <option value="regex">Regex Match</option>
        </select>
      </label>
      <label>
        Filter Value:
        <input
          type="text"
          value={filterValue}
          onChange={handleValueChange}
          placeholder="Enter filter value"
        />
      </label>
    </BaseNode>
  );
}

