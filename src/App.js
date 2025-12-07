import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Pipeline Builder</h1>
        <p className="app-subtitle">Create and manage your data processing pipelines</p>
      </header>
      <div className="app-content">
        <aside className="app-sidebar">
          <PipelineToolbar />
        </aside>
        <main className="app-main">
          <PipelineUI />
          <SubmitButton />
        </main>
      </div>
    </div>
  );
}

export default App;
