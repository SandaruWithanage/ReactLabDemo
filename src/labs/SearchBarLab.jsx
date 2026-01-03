import React, { useState, useMemo } from 'react';

const initialItems = [
  'Apple', 'Banana', 'Orange', 'Grape', 'Strawberry',
  'Pineapple', 'Mango', 'Blueberry', 'Raspberry', 'Kiwi',
  'Watermelon', 'Peach', 'Pear', 'Plum', 'Cherry'
];

function SearchBarLab() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    if (!searchTerm) {
      return initialItems;
    }
    return initialItems.filter(item =>
      item.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <div className="search-bar-lab">
      <h1>Search Bar Lab</h1>
      <input
        type="text"
        placeholder="Search items..."
        value={searchTerm}
        onChange={handleSearchChange}
        style={{ padding: '8px', marginBottom: '16px', width: '300px' }}
      />
      <ul>
        {filteredItems.map((item, index) => (
          <li key={index} style={{ padding: '4px 0' }}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default SearchBarLab;
