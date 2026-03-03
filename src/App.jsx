import React, { useState, useEffect, useMemo, useCallback } from 'react';
import './App.css';
import Table from './components/Table/Table';
import Filters from './components/Filters/Filters';
import Pagination from './components/Pagination/Pagination';
import UserModal from './components/Modal/UserModal';
import useFetch from './hooks/useFetch';

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [sortConfig, setSortConfig] = useState(null);
  const [columnWidths, setColumnWidths] = useState({});
  const [filters, setFilters] = useState({
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    phone: '',
  });
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10); 
  
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const { data, loading, error } = useFetch('https://dummyjson.com/users?limit=100');

  const genderMap = {
   'мужской': 'male',
    'женский': 'female',
    'male': 'male',
    'female': 'female'
  };

  useEffect(() => {
    if (data && data.users) {
      setUsers(data.users);
      setFilteredUsers(data.users);
    }
  }, [data]);

  const handleColumnResize = (columnIndex, newWidth) => {
    setColumnWidths(prev => ({
      ...prev,
      [columnIndex]: newWidth
    }));
  };

  const handleSort = useCallback((key) => {
    setSortConfig((current) => {
      if (!current || current.key !== key) {
        return { key, direction: 'asc' };
      }
      if (current.direction === 'asc') {
        return { key, direction: 'desc' };
      }
      return null; 
    });
  }, []);

  const sortedUsers = useMemo(() => {
    if (!sortConfig || sortConfig.direction === null) {
      return filteredUsers; 
    }

    return [...filteredUsers].sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      if (sortConfig.key === 'fullName') {
        aValue = `${a.firstName} ${a.lastName}`;
        bValue = `${b.firstName} ${b.lastName}`;
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredUsers, sortConfig]);

  useEffect(() => {
    let result = users;

    Object.keys(filters).forEach((key) => {
      const filterValue = filters[key].toLowerCase();
      if (filterValue) {
        result = result.filter((user) => {
          if (key === 'firstName' || key === 'lastName') {
            return user[key].toLowerCase().includes(filterValue);
          }
          if (key === 'age') {
            return user.age.toString().includes(filterValue);
          }
          if (key === 'gender') {
            const searchValue = genderMap[filterValue] || filterValue;
            return user.gender.toLowerCase() === searchValue.toLowerCase();
          }
          if (key === 'phone') {
            return user.phone.includes(filterValue);
          }
          return true;
        });
      }
    });

    setFilteredUsers(result);
    setCurrentPage(1); 
  }, [filters, users]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedUsers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage);

  const openModal = (user) => {
    setSelectedUser(user);
    setModalOpen(true);
  };

  const clearFilters = () => {
    setFilters({
      firstName: '',
      lastName: '',
      age: '',
      gender: '',
      phone: '',
    });
    setSortConfig(null);
  };

  return (
    <div className="app">
      <h1>Таблица пользователей</h1>
      
      {error && <div className="error">Ошибка загрузки: {error}</div>}
      
      <Filters 
        filters={filters} 
        setFilters={setFilters} 
        clearFilters={clearFilters}
      />
      
      {loading ? (
        <div className="loader">Загрузка...</div>
      ) : (
        <>
          <Table 
            data={currentItems} 
            sortConfig={sortConfig}
            onSort={handleSort}
            onRowClick={openModal}
            columnWidths={columnWidths}         
            onColumnResize={handleColumnResize}  
          />
          
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {modalOpen && (
        <UserModal 
          user={selectedUser}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;