import { useState } from 'react';
import Sidebar from './components/SideBar'
import RelatorioForm from './pages/RelatorioForm';

function App() {
  const [view, setView] = useState<string | null>(null);

  return (
    <div className="app-container">
      <Sidebar onSelect={setView} />

      <div className="content">
        {!view && <h1>Bem vindo ao sistema de relatórios</h1>}

        {view === 'dmc' && (
          <>
            <h2>DMC por Centro de Custo</h2>
            <RelatorioForm />
          </>
        )}
      </div>
    </div>
  );
}

export default App;