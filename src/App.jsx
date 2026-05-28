import { AgGridProvider } from 'ag-grid-react';
import { AllCommunityModule } from 'ag-grid-community';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import EmployeeTable from './components/EmployeeTable';
import { employees } from './data/employees';

function App() {
  return (
    <AgGridProvider modules={[AllCommunityModule]}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <SummaryCards data={employees} />
          </div>

          <EmployeeTable data={employees} />
        </main>

        <footer className="mt-12 pb-6 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>© 2024 Employee Management System</p>
        </footer>
      </div>
    </AgGridProvider>
  );
}

export default App;
