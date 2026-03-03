import React from 'react';

const TableRow = ({ user, onClick, columnWidths }) => {
  const getCellStyle = (index) => {
    if (columnWidths && columnWidths[index]) {
      return { width: `${columnWidths[index]}px` };
    }
    return {};
  };

  return (
    <tr onClick={onClick} className="clickable-row">
      <td style={getCellStyle(0)}>{`${user.firstName} ${user.lastName}`}</td>
      <td style={getCellStyle(1)}>{user.age}</td>
      <td style={getCellStyle(2)}>{user.gender === 'male' ? 'Мужской' : 'Женский'}</td>
      <td style={getCellStyle(3)}>{user.phone}</td>
      <td style={getCellStyle(4)}>{user.email}</td>
      <td style={getCellStyle(5)}>{user.address?.country || '—'}</td>
      <td style={getCellStyle(6)}>{user.address?.city || '—'}</td>
    </tr>
  );
};

export default TableRow;