// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      className="llm-node"
      inputHandles={[
        { id: `${id}-system`, name: 'system', style: { top: '33%' } },
        { id: `${id}-prompt`, name: 'prompt', style: { top: '67%' } }
      ]}
      outputHandles={[
        { id: `${id}-response`, name: 'response' }
      ]}
    >
      <div style={{ fontSize: '12px', opacity: 0.9 }}>
        Large Language Model
      </div>
    </BaseNode>
  );
}
