import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import QuoteListPage from "./pages/QuoteListPage";
import CreateQuotePage from "./pages/CreateQuotePage";
import QuoteDetailPage from "./pages/QuoteDetailPage";
import EditQuotePage from "./pages/EditQuotePage";

function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="site-header-inner">
          <Link className="brand" to="/">
            HealthCoverSim
          </Link>

          <nav>
            <Link to="/">Quotes</Link>
            <Link to="/quotes/new">Create Quote</Link>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<QuoteListPage />} />

        <Route
          path="/quotes/new"
          element={<CreateQuotePage />}
        />

        <Route
          path="/quotes/:id"
          element={<QuoteDetailPage />}
        />

        <Route
          path="/quotes/:id/edit"
          element={<EditQuotePage />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
