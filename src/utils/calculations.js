/**
 * Calculate total number of employees
 */
export const getTotalEmployees = (data) => {
  return data.length;
};

/**
 * Calculate number of active employees
 */
export const getActiveEmployees = (data) => {
  return data.filter(emp => emp.isActive).length;
};

/**
 * Calculate average salary across all employees
 */
export const getAverageSalary = (data) => {
  if (data.length === 0) return 0;
  const total = data.reduce((sum, emp) => sum + emp.salary, 0);
  return Math.round(total / data.length);
};

/**
 * Count unique departments
 */
export const getDepartmentCount = (data) => {
  const departments = new Set(data.map(emp => emp.department));
  return departments.size;
};

/**
 * Format number as USD currency
 */
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

/**
 * Get color styling based on performance rating
 * Returns Tailwind CSS classes
 */
export const getPerformanceColor = (rating) => {
  if (rating >= 4.5) {
    return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
  } else if (rating >= 4.0) {
    return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
  } else {
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
  }
};

/**
 * Get status badge styling
 */
export const getStatusBadge = (isActive) => {
  if (isActive) {
    return {
      text: 'Active',
      className: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    };
  } else {
    return {
      text: 'Inactive',
      className: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
    };
  }
};
