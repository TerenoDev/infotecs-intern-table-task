import React from 'react';
import TableHeader from './TableHeader';
import TableRow from './TableRow';
import './Table.css';

const Table = ({ data, sortConfig, onSort, onRowClick, columnWidths, onColumnResize }) => {
  const columns = [
    { key: 'fullName', label: 'ФИО', sortable: true },
    { key: 'age', label: 'Возраст', sortable: true },
    { key: 'gender', label: 'Пол', sortable: true },
    { key: 'phone', label: 'Телефон', sortable: true },
    { key: 'email', label: 'Email', sortable: false },
    { key: 'country', label: 'Страна', sortable: false },
    { key: 'city', label: 'Город', sortable: false },
  ];

  return (
    <div className="table-container">
      <table className="user-table">
        <TableHeader 
          columns={columns}
          sortConfig={sortConfig}
          onSort={onSort}
          columnWidths={columnWidths}
          onColumnResize={onColumnResize}
        />
        <tbody>
          {data.map((user) => (
            <TableRow 
              key={user.id} 
              user={user} 
              onClick={() => onRowClick(user)}
              columnWidths={columnWidths} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;