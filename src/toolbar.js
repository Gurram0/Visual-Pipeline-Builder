import { DraggableNode } from './draggableNode';
import './toolbar.css';

export const PipelineToolbar = () => {

    return (
        <div className="toolbar-container">
            <h2 className="toolbar-title">Node Palette</h2>
            <div className="toolbar-section">
                <h3 className="toolbar-section-title">Core Nodes</h3>
                <div className="toolbar-nodes">
                    <DraggableNode type='customInput' label='Input' />
                    <DraggableNode type='llm' label='LLM' />
                    <DraggableNode type='customOutput' label='Output' />
                    <DraggableNode type='text' label='Text' />
                </div>
            </div>
            <div className="toolbar-section">
                <h3 className="toolbar-section-title">Processing Nodes</h3>
                <div className="toolbar-nodes">
                    <DraggableNode type='process' label='Process' />
                    <DraggableNode type='transform' label='Transform' />
                    <DraggableNode type='filter' label='Filter' />
                    <DraggableNode type='condition' label='Condition' />
                    <DraggableNode type='merge' label='Merge' />
                </div>
            </div>
        </div>
    );
};
