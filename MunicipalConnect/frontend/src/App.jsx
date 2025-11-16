import { AuthProvider } from "./context/AuthContext";
import { RequestProvider } from "./context/RequestContext";
import { ThemeProvider } from "./context/ThemeContext";
import AppRouter from "./router/AppRouter";


function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <RequestProvider>
          <AppRouter />
        </RequestProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
