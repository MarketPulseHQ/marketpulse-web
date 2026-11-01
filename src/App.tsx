import AppLayout from "./components/layout/AppLayout";
import DashboardPage from "./features/dashboard/DashboardPage";
import "./styles/dashboard.css";

function App() {
    return (
        <AppLayout>
            <DashboardPage />
        </AppLayout>
    );
}

export default App;