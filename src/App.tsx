import './App.scss';
import SearchPage from './components/SearchPage/SearchPage.tsx';
import { SnackbarProvider } from "./contexts/SnackbarContext.tsx";

function App() {
  return (
    <div className="app">
      <SnackbarProvider>
      <SearchPage />
      </SnackbarProvider>
    </div>
  );
}

export default App;
