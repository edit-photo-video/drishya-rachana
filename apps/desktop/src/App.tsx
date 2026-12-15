import { PageFooter } from './components/PageFooter'
import { SetupCard } from './components/SetupCard'
import { Sidebar } from './components/Sidebar'
import { WorkflowOverview } from './components/WorkflowOverview'
import { WorkspaceHeader } from './components/WorkspaceHeader'
import { MediaWorkspace } from './features/media-selection/MediaWorkspace'
import './App.css'

function App() {
  return (
    <main className="app-shell">
      <Sidebar />
      <section className="main-panel" id="workspace">
        <WorkspaceHeader />
        <div className="content">
          <MediaWorkspace />
          <SetupCard />
          <WorkflowOverview />
          <PageFooter />
        </div>
      </section>
    </main>
  )
}

export default App
