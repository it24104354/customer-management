import React, { useState, useEffect } from 'react';
import { createCustomer, updateCustomer } from '../api/customerApi';

const emptyAddress = { addressLine1: '', addressLine2: '', city: '', country: '' };

const CustomerForm = ({ existingCustomer, onSaveSuccess, onCancel, refreshFlag }) => {
  const [customer, setCustomer] = useState({
    name: '',
    dob: '',
    nic: '',
    mobileNumbers: [''],
    addresses: [{ ...emptyAddress }],
    familyMembers: []
  });

  useEffect(() => {
    if (existingCustomer) {
      setCustomer({
        ...existingCustomer,
        mobileNumbers: existingCustomer.mobileNumbers?.length ? existingCustomer.mobileNumbers : [''],
        addresses: existingCustomer.addresses?.length ? existingCustomer.addresses : [{ ...emptyAddress }]
      });
    } else {
      setCustomer({
        name: '', dob: '', nic: '', mobileNumbers: [''], addresses: [{ ...emptyAddress }], familyMembers: []
      });
    }
  }, [existingCustomer, refreshFlag]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleMobileChange = (index, value) => {
    const newMobiles = [...customer.mobileNumbers];
    newMobiles[index] = value;
    setCustomer(prev => ({ ...prev, mobileNumbers: newMobiles }));
  };

  const addMobile = () => {
    setCustomer(prev => ({ ...prev, mobileNumbers: [...prev.mobileNumbers, ''] }));
  };

  const removeMobile = (index) => {
    const newMobiles = customer.mobileNumbers.filter((_, i) => i !== index);
    setCustomer(prev => ({ ...prev, mobileNumbers: newMobiles.length ? newMobiles : [''] }));
  };

  const handleAddressChange = (index, field, value) => {
    const newAddresses = [...customer.addresses];
    newAddresses[index][field] = value;
    setCustomer(prev => ({ ...prev, addresses: newAddresses }));
  };

  const addAddress = () => {
    setCustomer(prev => ({ ...prev, addresses: [...prev.addresses, { ...emptyAddress }] }));
  };

  const removeAddress = (index) => {
    const newAddresses = customer.addresses.filter((_, i) => i !== index);
    setCustomer(prev => ({ ...prev, addresses: newAddresses.length ? newAddresses : [{ ...emptyAddress }] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Clean up empty mobiles
    const cleanedCustomer = {
      ...customer,
      mobileNumbers: customer.mobileNumbers.filter(m => m.trim() !== '')
    };
    
    try {
      if (existingCustomer?.id) {
        await updateCustomer(existingCustomer.id, cleanedCustomer);
      } else {
        await createCustomer(cleanedCustomer);
      }
      onSaveSuccess();
    } catch (error) {
      console.error('Error saving customer:', error);
      alert('Error saving customer. Check console for details.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name *</label>
        <input type="text" name="name" className="form-control" value={customer.name} onChange={handleChange} required />
      </div>
      
      <div className="form-row">
        <div className="form-group" style={{ flex: 1 }}>
          <label>Date of Birth *</label>
          <input type="date" name="dob" className="form-control" value={customer.dob} onChange={handleChange} required />
        </div>
        <div className="form-group" style={{ flex: 1 }}>
          <label>NIC Number *</label>
          <input type="text" name="nic" className="form-control" value={customer.nic} onChange={handleChange} required />
        </div>
      </div>

      <div className="dynamic-list">
        <h4>Mobile Numbers</h4>
        {customer.mobileNumbers.map((mobile, index) => (
          <div key={index} className="form-row">
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. +94771234567"
              value={mobile} 
              onChange={(e) => handleMobileChange(index, e.target.value)} 
            />
            <button type="button" className="danger small" onClick={() => removeMobile(index)}>Remove</button>
          </div>
        ))}
        <button type="button" className="secondary small" onClick={addMobile}>+ Add Mobile</button>
      </div>

      <div className="dynamic-list">
        <h4>Addresses</h4>
        {customer.addresses.map((address, index) => (
          <div key={index} style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: index < customer.addresses.length - 1 ? '1px solid #e5e7eb' : 'none' }}>
            <div className="form-group">
              <input type="text" className="form-control" placeholder="Address Line 1" value={address.addressLine1} onChange={(e) => handleAddressChange(index, 'addressLine1', e.target.value)} />
            </div>
            <div className="form-group">
              <input type="text" className="form-control" placeholder="Address Line 2" value={address.addressLine2} onChange={(e) => handleAddressChange(index, 'addressLine2', e.target.value)} />
            </div>
            <div className="form-row">
              <input type="text" className="form-control" placeholder="City" value={address.city} onChange={(e) => handleAddressChange(index, 'city', e.target.value)} />
              <input type="text" className="form-control" placeholder="Country" value={address.country} onChange={(e) => handleAddressChange(index, 'country', e.target.value)} />
            </div>
            <button type="button" className="danger small" onClick={() => removeAddress(index)} style={{ marginTop: '0.5rem' }}>Remove Address</button>
          </div>
        ))}
        <button type="button" className="secondary small" onClick={addAddress}>+ Add Address</button>
      </div>

      <div className="actions">
        <button type="submit">Save Customer</button>
        {existingCustomer && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
};

export default CustomerForm;
