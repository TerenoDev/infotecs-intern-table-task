import React, { useState } from 'react';
import ColumnResizer from './ColumnResizer';

const TableHeader = ({ columns, sortConfig, onSort, onColumnResize }) => {
  const [columnWidths, setColumnWidths] = useState({});
  const handleResize = (columnIndex, newWidth) => {
    setColumnWidths(prev => ({
      ...prev,
      [columnIndex]: newWidth
    }));
    
    if (onColumnResize) {
      onColumnResize(columnIndex, newWidth);
    }
  };

  const getSortIcon = (key) => {
    if (!sortConfig || sortConfig.key !== key) {
      return '↕️';
    }
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  return (
    <thead>
      <tr>
        {columns.map((col, index) => (
          <th 
            key={col.key}
            onClick={() => col.sortable && onSort(col.key)}
            className={col.sortable ? 'sortable' : ''}
            style={{ 
              width: columnWidths[index] ? `${columnWidths[index]}px` : 'auto',
              position: 'relative' 
            }}
          >
            {col.label} {col.sortable && getSortIcon(col.key)}
            
            {}
            <ColumnResizer 
              onResize={handleResize}
              columnIndex={index}
            />
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;