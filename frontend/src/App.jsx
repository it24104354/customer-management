import React, { useState } from 'react';
import CustomerList from './components/CustomerList';
import CustomerForm from './components/CustomerForm';

function App() {
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [refreshFlag, setRefreshFlag] = useState(0);

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
  };

  const handleSaveSuccess = () => {
    setEditingCustomer(null);
    setRefreshFlag(prev => prev + 1);
  };

  const handleCancel = () => {
    setEditingCustomer(null);
  };

  return (
    <div className="container">
      <header>
        <h1>Customer Management System</h1>
      </header>
      <main className="main-content">
        <div className="form-section">
          <h2>{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</h2>
          <CustomerForm 
            existingCustomer={editingCustomer} 
            onSaveSuccess={handleSaveSuccess} 
            onCancel={handleCancel}
            refreshFlag={refreshFlag}
          />
        </div>
        <div className="list-section">
          <CustomerList 
            onEdit={handleEdit} 
            refreshFlag={refreshFlag} 
          />
        </div>
      </main>
    </div>
  );
}

export default App;
