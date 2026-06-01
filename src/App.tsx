import { Toaster } from 'sonner';
import { Home } from '@/pages/Home';

function App() {
  return (
    <>
      <Home />
      <Toaster
        position="top-right"
        richColors
        closeButton
        expand
      />
    </>
  );
}

export default App;
