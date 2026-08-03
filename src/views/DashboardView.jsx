import React, { useState, useEffect } from 'react';
import { auth } from '../firebaseConfig';
import InputField from '../components/InputField';
import SubmitButton from '../components/SubmitButton';
import FormError from '../components/FormError';

const CATEGORY_COLORS = {
  Food: { bg: '#ffeecb', text: '#b25e00' },          
  Petrol: { bg: '#e2f0fd', text: '#0b57d0' },        
  Salary: { bg: '#e6f4ea', text: '#137333' },        
  Entertainment: { bg: '#fce4ec', text: '#c2185b' }, 
  Utilities: { bg: '#f3e5f5', text: '#7b1fa2' },     
  Default: { bg: '#e9ecef', text: '#495057' }        
};

const DashboardView = ({ onLogout, isProfileComplete, onCompleteProfileClick }) => {
  const [money, setMoney] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  
  
  const [editingId, setEditingId] = useState(null);

  const DB_URL = "https://expensetracker-ebac4-default-rtdb.firebaseio.com/";

  
  const fetchExpenses = async () => {
    if (!auth.currentUser) return;
    try {
      const token = await auth.currentUser.getIdToken();
      const uid = auth.currentUser.uid;
      
      const response = await fetch(`${DB_URL}/users/${uid}/expenses.json?auth=${token}`);
      const data = await response.json();
      
      if (data) {
        const loadedExpenses = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setExpenses(loadedExpenses.reverse());
      } else {
        setExpenses([]);
      }
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  
  const handleAddExpense = async (e) => {
    e.preventDefault();
    setFormError('');
    setLoading(true);

    const expensePayload = {
      money: parseFloat(money).toFixed(2),
      description: description.trim(),
      category: category
    };

    try {
      const token = await auth.currentUser.getIdToken();
      const uid = auth.currentUser.uid;

      if (editingId) {
        
        const response = await fetch(`${DB_URL}/users/${uid}/expenses/${editingId}.json?auth=${token}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(expensePayload)
        });

        if (!response.ok) throw new Error('Could not update application data.');
        
        setEditingId(null);
      } else {
        
        const response = await fetch(`${DB_URL}/users/${uid}/expenses.json?auth=${token}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(expensePayload)
        });

        if (!response.ok) throw new Error('Could not connect to database.');
      }

      setMoney('');
      setDescription('');
      setCategory('');
      fetchExpenses(); 
    } catch (err) {
      setFormError(err.message || 'Failed to sync transaction changes.');
    } finally {
      setLoading(false);
    }
  };

  
  const startEdit = (item) => {
    setEditingId(item.id);
    setMoney(item.money);
    setDescription(item.description);
    setCategory(item.category);
  };

  
  const clearEditMode = () => {
    setEditingId(null);
    setMoney('');
    setDescription('');
    setCategory('');
  };

  
  const deleteExpense = async (expenseId) => {
    setFormError('');
    try {
      const token = await auth.currentUser.getIdToken();
      const uid = auth.currentUser.uid;

      const response = await fetch(`${DB_URL}/users/${uid}/expenses/${expenseId}.json?auth=${token}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Could not remove records from backend.');

      
      console.log("Expense successfuly deleted");
      
      fetchExpenses();
    } catch (err) {
      setFormError(err.message || 'Error processing deletion.');
    }
  };

  const getBadgeStyle = (catName) => {
    const colors = CATEGORY_COLORS[catName] || CATEGORY_COLORS.Default;
    return {
      ...styles.itemBadge,
      backgroundColor: colors.bg,
      color: colors.text
    };
  };

  return (
    <div style={styles.container}>
      <div style={styles.navbar}>
        <h2>Dashboard</h2>
        <button onClick={onLogout} style={styles.logoutBtn}>Logout</button>
      </div>

      <div style={styles.layout}>
        <div style={styles.sidebar}>
          {!isProfileComplete && (
            <div style={styles.alertCard}>
              <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>⚠️ Profile Incomplete</p>
              <button onClick={onCompleteProfileClick} style={styles.actionLink}>Update Info</button>
            </div>
          )}
        </div>

        <div style={styles.mainContent}>
          <div style={styles.card}>
            <h3 style={{ marginTop: 0 }}>
              {editingId ? '✏️ Edit Expense' : 'Add New Expense'}
            </h3>
            
            <FormError message={formError} />

            <form onSubmit={handleAddExpense}>
              <InputField 
                label="Amount (₹)" 
                id="money" 
                type="number" 
                value={money} 
                onChange={(e) => setMoney(e.target.value)} 
                placeholder="Enter amount" 
                required 
              />
              
              <InputField 
                label="Description" 
                id="description" 
                type="text" 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                placeholder="What did you buy?" 
                required 
              />

              <div style={{ marginBottom: '15px' }}>
                <label htmlFor="category" style={styles.label}>Category *</label>
                
                <select 
                  id="category" 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)} 
                  required 
                  style={{
                    ...styles.select,
                    color: category ? (CATEGORY_COLORS[category]?.text || '#333') : '#888',
                    fontWeight: category ? '600' : 'normal'
                  }}
                >
                  <option value="" style={{ color: '#888' }}>Select Category</option>
                  <option value="Food" style={{ color: CATEGORY_COLORS.Food.text, fontWeight: '600' }}>🍔 Food</option>
                  <option value="Petrol" style={{ color: CATEGORY_COLORS.Petrol.text, fontWeight: '600' }}>⛽ Petrol</option>
                  <option value="Salary" style={{ color: CATEGORY_COLORS.Salary.text, fontWeight: '600' }}>💼 Salary</option>
                  <option value="Entertainment" style={{ color: CATEGORY_COLORS.Entertainment.text, fontWeight: '600' }}>🎬 Entertainment</option>
                  <option value="Utilities" style={{ color: CATEGORY_COLORS.Utilities.text, fontWeight: '600' }}>⚡ Utilities</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <SubmitButton 
                  isLoading={loading} 
                  isDisabled={!money || !description || !category} 
                  text={editingId ? "Submit" : "Save Expense"} 
                />
                {editingId && (
                  <button 
                    type="button" 
                    onClick={clearEditMode} 
                    style={styles.cancelBtn}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div style={styles.card}>
            <h3 style={{ marginTop: 0, borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Recent Transactions</h3>
            {expenses.length === 0 ? (
              <p style={{ color: '#888', textAlign: 'center' }}>No expenses recorded yet.</p>
            ) : (
              <div style={styles.list}>
                {expenses.map((item) => (
                  <div key={item.id} style={styles.listItem}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <span style={styles.itemTitle}>{item.description}</span>
                      <span style={getBadgeStyle(item.category)}>{item.category}</span>
                    </div>
                  
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <span style={{
                        ...styles.itemAmount,
                        color: item.category === 'Salary' ? '#137333' : '#c5221f'
                      }}>
                        {item.category === 'Salary' ? '+' : '-'} ₹{item.money}
                      </span>
                      
                      
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <button 
                          type="button"
                          onClick={() => startEdit(item)}
                          style={styles.editRowBtn}
                          title="Edit transaction"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteExpense(item.id)}
                          style={styles.deleteRowBtn}
                          title="Delete transaction"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { minHeight: '100vh', backgroundColor: '#f8f9fa', fontFamily: 'sans-serif' },
  navbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', backgroundColor: '#fff', borderBottom: '1px solid #ddd' },
  logoutBtn: { padding: '8px 16px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  layout: { display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '20px', maxWidth: '1000px', margin: '0 auto' },
  sidebar: { flex: '1 1 250px' },
  mainContent: { flex: '2 1 600px', display: 'flex', flexDirection: 'column', gap: '20px' },
  card: { backgroundColor: '#fff', padding: '20px', borderRadius: '6px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' },
  alertCard: { backgroundColor: '#fff3cd', color: '#856404', padding: '15px', borderRadius: '6px', border: '1px solid #ffeeba' },
  actionLink: { backgroundColor: '#856404', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
  label: { display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '14px', color: '#444' },
  select: { width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box', fontSize: '14px', backgroundColor: '#fff' },
  list: { display: 'flex', flexDirection: 'column', gap: '10px' },
  listItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 15px', backgroundColor: '#fdfdfd', border: '1px solid #eaeaea', borderRadius: '6px' },
  itemTitle: { fontWeight: '500', color: '#333' },
  itemAmount: { fontWeight: 'bold', fontSize: '15px' },
  itemBadge: { fontSize: '12px', padding: '3px 8px', borderRadius: '12px', fontWeight: 'bold' },
  cancelBtn: { padding: '10px 15px', border: '1px solid #ccc', background: '#fff', color: '#333', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  editRowBtn: { border: 'none', background: 'none', color: '#007bff', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', padding: 0 },
  deleteRowBtn: { border: 'none', background: 'none', color: '#dc3545', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', padding: 0 }
};

export default DashboardView;
