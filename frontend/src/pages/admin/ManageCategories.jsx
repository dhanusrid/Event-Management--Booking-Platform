import React, { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../context/ToastContext'

export default function ManageCategories() {
  const { categories, addCategory, deleteCategory } = useApp()
  const { showToast } = useToast()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    addCategory(name, description)
    setName('')
    setDescription('')
    showToast('Category added.', 'success')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <h1 className="page-title">Manage Categories</h1>
        <p className="page-subtitle">Add or remove event categories shown across the platform.</p>
      </div>

      <div className="charts-grid" style={{ alignItems: 'start' }}>
        <div className="card">
          <div className="card-header">
            <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>Existing Categories</h3>
          </div>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 600 }}>{c.name}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>{c.description}</td>
                    <td>
                      <button
                        className="btn btn-ghost btn-icon"
                        style={{ color: 'var(--danger)' }}
                        onClick={() => {
                          deleteCategory(c.id)
                          showToast('Category deleted.', 'success')
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card card-body">
          <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 14 }}>Add New Category</h3>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Category Name *</label>
              <input
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Health & Wellness"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short category description..."
              />
            </div>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Add Category
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
