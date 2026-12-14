import { StoreProvider } from './common/store';
import { AppRouter } from './router/AppRouter';

function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}

export default App;