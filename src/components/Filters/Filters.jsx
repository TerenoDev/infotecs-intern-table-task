import React from 'react';
import './Filters.css';

const Filters = ({ filters, setFilters, clearFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="filters-container">
      <input
        type="text"
        name="firstName"
        placeholder="Фильтр по имени"
        value={filters.firstName}
        onChange={handleChange}
        className="filter-input"
      />
      <input
        type="text"
        name="lastName"
        placeholder="Фильтр по фамилии"
        value={filters.lastName}
        onChange={handleChange}
        className="filter-input"
      />
      <input
        type="text"
        name="age"
        placeholder="Фильтр по возрасту"
        value={filters.age}
        onChange={handleChange}
        className="filter-input"
      />
      <select
        name="gender"
        value={filters.gender}
        onChange={handleChange}
        className="filter-input"
      >
        <option value="">Все полы</option>
        <option value="male">Мужской</option>
        <option value="female">Женский</option>
      </select>
      <input
        type="text"
        name="phone"
        placeholder="Фильтр по телефону"
        value={filters.phone}
        onChange={handleChange}
        className="filter-input"
      />
      <button onClick={clearFilters} className="clear-btn">
        Сбросить все
      </button>
    </div>
  );
};

export default Filters;