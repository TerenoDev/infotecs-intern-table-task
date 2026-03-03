import React, { useState, useCallback, useRef, useEffect } from 'react';
import './ColumnResizer.css';

const ColumnResizer = ({ onResize, columnIndex }) => {
  const [isResizing, setIsResizing] = useState(false);
  const startXRef = useRef(0);
  const startWidthRef = useRef(0);

  const handleMouseDown = useCallback((e) => {
    e.preventDefault(); 
    setIsResizing(true);
    startXRef.current = e.clientX; 
    
    const th = e.target.closest('th');
    if (th) {
      const currentWidth = th.offsetWidth;
      startWidthRef.current = currentWidth;
    }
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!isResizing) return;

    e.preventDefault();
    
    const deltaX = e.clientX - startXRef.current;
    
    const newWidth = Math.max(50, startWidthRef.current + deltaX);
    
    onResize(columnIndex, newWidth);
  }, [isResizing, onResize, columnIndex]);

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
  }, []);

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none'; 
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isResizing, handleMouseMove, handleMouseUp]);

  return (
    <div 
      className="column-resizer"
      onMouseDown={handleMouseDown}
      title="Перетащите, чтобы изменить ширину колонки"
    >
      <div className="resizer-line" />
    </div>
  );
};

export default ColumnResizer;