import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { formatCurrency, getPerformanceColor } from '../utils/calculations';

const StatusBadgeRenderer = (props) => {
  const isActive = props.value;
  const badgeClass = isActive
    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${badgeClass}`}>
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );
};

const PerformanceRenderer = (props) => {
  const rating = props.value;
  const colorClass = getPerformanceColor(rating);

  return (
    <span className={`px-2 py-1 rounded-md text-xs font-semibold ${colorClass}`}>
      {rating.toFixed(1)}
    </span>
  );
};

const EmployeeTable = ({ data }) => {
  const gridRef = useRef();
  const [searchText, setSearchText] = useState('');
  const [selectedRowCount, setSelectedRowCount] = useState(0);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    checkDarkMode();

    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  const columnDefs = useMemo(() => [
    {
      field: 'id',
      headerName: 'ID',
      width: 80,
      checkboxSelection: true,
      headerCheckboxSelection: true,
      filter: 'agNumberColumnFilter',
    },
    {
      field: 'name',
      headerName: 'Name',
      width: 180,
      valueGetter: (params) => `${params.data.firstName} ${params.data.lastName}`,
      filter: 'agTextColumnFilter',
    },
    {
      field: 'email',
      headerName: 'Email',
      width: 220,
      filter: 'agTextColumnFilter',
    },
    {
      field: 'department',
      headerName: 'Department',
      width: 140,
      filter: 'agTextColumnFilter',
    },
    {
      field: 'position',
      headerName: 'Position',
      width: 180,
      filter: 'agTextColumnFilter',
    },
    {
      field: 'salary',
      headerName: 'Salary',
      width: 130,
      valueFormatter: (params) => formatCurrency(params.value),
      filter: 'agNumberColumnFilter',
      type: 'numericColumn',
    },
    {
      field: 'location',
      headerName: 'Location',
      width: 130,
      filter: 'agTextColumnFilter',
    },
    {
      field: 'performanceRating',
      headerName: 'Performance',
      width: 130,
      cellRenderer: PerformanceRenderer,
      filter: 'agNumberColumnFilter',
      type: 'numericColumn',
    },
    {
      field: 'isActive',
      headerName: 'Status',
      width: 120,
      cellRenderer: StatusBadgeRenderer,
      filter: 'agTextColumnFilter',
    },
    {
      field: 'hireDate',
      headerName: 'Hire Date',
      width: 130,
      filter: 'agDateColumnFilter',
    },
    {
      field: 'projectsCompleted',
      headerName: 'Projects',
      width: 110,
      filter: 'agNumberColumnFilter',
      type: 'numericColumn',
    },
  ], []);

  const defaultColDef = useMemo(() => ({
    sortable: true,
    filter: true,
    resizable: true,
    floatingFilter: true,
  }), []);

  const onGridReady = useCallback((params) => {
    gridRef.current = params.api;
  }, []);

  const onQuickFilterChange = useCallback((e) => {
    const value = e.target.value;
    setSearchText(value);
    gridRef.current?.setGridOption('quickFilterText', value);
  }, []);

  const onSelectionChanged = useCallback(() => {
    const selectedRows = gridRef.current?.getSelectedRows() || [];
    setSelectedRowCount(selectedRows.length);
  }, []);

  const exportToCSV = useCallback(() => {
    const date = new Date().toISOString().split('T')[0];
    gridRef.current?.exportDataAsCsv({
      fileName: `employees_${date}.csv`,
    });
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Employee List
          </h2>
          {selectedRowCount > 0 && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {selectedRowCount} row{selectedRowCount !== 1 ? 's' : ''} selected
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search all columns..."
              value={searchText}
              onChange={onQuickFilterChange}
              className="w-full sm:w-64 px-4 py-2 pl-10 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg
              className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <button
            onClick={exportToCSV}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Export CSV
          </button>
        </div>
      </div>

      <div className={isDark ? 'ag-theme-alpine-dark' : 'ag-theme-alpine'} style={{ height: 600 }}>
        <AgGridReact
          ref={gridRef}
          rowData={data}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20, 50]}
          rowSelection="multiple"
          onGridReady={onGridReady}
          onSelectionChanged={onSelectionChanged}
          animateRows={true}
          suppressCellFocus={true}
          modules={[AllCommunityModule]}
        />
      </div>
    </div>
  );
};

export default EmployeeTable;
