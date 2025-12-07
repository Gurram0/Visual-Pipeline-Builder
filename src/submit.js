import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import './submit.css';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const handleSubmit = async () => {
    // Don't submit if there's nothing
    if (nodes.length === 0) {
      return;
    }

    try {
      const payload = {
        nodes: nodes,
        edges: edges
      };

      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      
      // Show results to user
      const msg = `Pipeline Analysis:\n\n` +
        `Nodes: ${data.num_nodes}\n` +
        `Edges: ${data.num_edges}\n` +
        `Valid DAG: ${data.is_dag ? 'Yes ✓' : 'No ✗ (has cycles)'}`;
      
      alert(msg);
    } catch (err) {
      console.error('Failed to submit:', err);
      alert(`Error: ${err.message}\n\nIs the backend running on port 8000?`);
    }
  };

  return (
    <div className="submit-container">
      <button 
        type="button" 
        className="submit-button"
        onClick={handleSubmit}
        disabled={nodes.length === 0}
      >
        Submit Pipeline
      </button>
      {nodes.length === 0 && (
        <p className="submit-hint">Add nodes to the canvas to submit</p>
      )}
    </div>
  );
}
