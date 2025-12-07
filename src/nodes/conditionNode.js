
import { useState, useEffect } from 'react';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [condition, setCondition] = useState(data?.condition || 'if');
  const [comparison, setComparison] = useState(data?.comparison || '==');

  useEffect(() => {
    if (data?.condition !== undefined && data.condition !== condition) {
      setCondition(data.condition);
    }
    if (data?.comparison !== undefined && data.comparison !== comparison) {
      setComparison(data.comparison);
    }
  }, [data?.condition, data?.comparison]);

  const handleConditionChange = (e) => {
    const value = e.target.value;
    setCondition(value);
    updateNodeField(id, 'condition', value);
  };

  const handleComparisonChange = (e) => {
    const value = e.target.value;
    setComparison(value);
    updateNodeField(id, 'comparison', value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Condition"
      className="condition-node"
      inputHandles={[
        { id: `${id}-value1`, name: 'value1', style: { top: '30%' } },
        { id: `${id}-value2`, name: 'value2', style: { top: '60%' } }
      ]}
      outputHandles={[
        { id: `${id}-true`, name: 'true', style: { top: '30%' } },
        { id: `${id}-false`, name: 'false', style: { top: '70%' } }
      ]}
    >
      <label>
        Condition Type:
        <select value={condition} onChange={handleConditionChange}>
          <option value="if">If</option>
          <option value="switch">Switch</option>
          <option value="ternary">Ternary</option>
        </select>
      </label>
      <label>
        Comparison:
        <select value={comparison} onChange={handleComparisonChange}>
          <option value="==">Equal (==)</option>
          <option value="!=">Not Equal (!=)</option>
          <option value=">">Greater Than (&gt;)</option>
          <option value="<">Less Than (&lt;)</option>
          <option value=">=">Greater or Equal (&gt;=)</option>
          <option value="<=">Less or Equal (&lt;=)</option>
        </select>
      </label>
    </BaseNode>
  );
}

