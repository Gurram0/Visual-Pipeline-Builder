
import { Handle, Position } from 'reactflow';
import './BaseNode.css';

export const BaseNode = ({ 
  id, 
  data = {}, 
  title, 
  inputHandles = [], 
  outputHandles = [], 
  children,
  style = {},
  className = ''
}) => {
  return (
    <div className={`base-node ${className}`} style={style}>
      {/* Left side handles for inputs */}
      {inputHandles.map((handle, idx) => (
        <Handle
          key={handle.id || `input-${idx}`}
          type="target"
          position={Position.Left}
          id={handle.id || `${id}-${handle.name || `input-${idx}`}`}
          style={handle.style || {}}
          className={handle.className || ''}
        />
      ))}

      {/* Title at the top */}
      {title && (
        <div className="base-node-header">
          <span className="base-node-title">{title}</span>
        </div>
      )}

      {/* Main content area */}
      <div className="base-node-content">
        {children}
      </div>

      {/* Right side handles for outputs */}
      {outputHandles.map((handle, idx) => (
        <Handle
          key={handle.id || `output-${idx}`}
          type="source"
          position={Position.Right}
          id={handle.id || `${id}-${handle.name || `output-${idx}`}`}
          style={handle.style || {}}
          className={handle.className || ''}
        />
      ))}
    </div>
  );
};

