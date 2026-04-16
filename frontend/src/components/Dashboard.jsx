import { useState, useEffect } from 'react'
import axios from 'axios'

function Dashboard({ token, onLogout }) {
  const [applications, setApplications] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({
    company_name: '',
    role_title: '',
    status: 'applied',
    notes: '',
  })

  const api = axios.create({
    baseURL: 'http://localhost:8000',
    headers: { Authorization: `Bearer ${token}` }
  })

  const fetchApplications = async () => {
    try {
      const response = await api.get('/applications/')
      setApplications(response.data)
    } catch (err) {
      console.error('Failed to fetch applications', err)
    }
  }

  useEffect(() => {
    fetchApplications()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/applications/', formData)
      setFormData({ company_name: '', role_title: '', status: 'applied', notes: '' })
      setShowForm(false)
      fetchApplications()
    } catch (err) {
      console.error('Failed to create application', err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.delete(`/applications/${id}`)
      fetchApplications()
    } catch (err) {
      console.error('Failed to delete application', err)
    }
  }

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/applications/${id}`, { status: newStatus })
      fetchApplications()
    } catch (err) {
      console.error('Failed to update status', err)
    }
  }

  const filtered = applications
    .filter(a => statusFilter === 'all' || a.status === statusFilter)
    .filter(a =>
      a.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.role_title.toLowerCase().includes(searchTerm.toLowerCase())
    )

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Job Applications</h1>
        <button onClick={onLogout}>Logout</button>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ background: '#f0f0f0', padding: '15px 25px', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{applications.length}</div>
          <div>Total</div>
        </div>
        <div style={{ background: '#fff3cd', padding: '15px 25px', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{applications.filter(a => a.status === 'applied').length}</div>
          <div>Applied</div>
        </div>
        <div style={{ background: '#cce5ff', padding: '15px 25px', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{applications.filter(a => a.status === 'interviewing').length}</div>
          <div>Interviewing</div>
        </div>
        <div style={{ background: '#d4edda', padding: '15px 25px', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{applications.filter(a => a.status === 'offered').length}</div>
          <div>Offered</div>
        </div>
        <div style={{ background: '#f8d7da', padding: '15px 25px', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{applications.filter(a => a.status === 'rejected').length}</div>
          <div>Rejected</div>
        </div>
      </div>

      <button onClick={() => setShowForm(!showForm)} style={{ marginBottom: '20px', padding: '10px 20px' }}>
        {showForm ? 'Cancel' : '+ Add Application'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: '#f5f5f5', padding: '20px', marginBottom: '20px' }}>
          <div>
            <label>Company</label><br />
            <input
              value={formData.company_name}
              onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              required
            />
          </div>
          <div>
            <label>Role</label><br />
            <input
              value={formData.role_title}
              onChange={(e) => setFormData({ ...formData, role_title: e.target.value })}
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              required
            />
          </div>
          <div>
            <label>Status</label><br />
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            >
              <option value="applied">Applied</option>
              <option value="interviewing">Interviewing</option>
              <option value="offered">Offered</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div>
            <label>Notes</label><br />
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              rows={3}
            />
          </div>
          <button type="submit" style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Save</button>
        </form>
      )}

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          placeholder="Search by company or role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="all">All Statuses</option>
          <option value="applied">Applied</option>
          <option value="interviewing">Interviewing</option>
          <option value="offered">Offered</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p>No applications found.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ddd' }}>
              <th style={{ textAlign: 'left', padding: '10px' }}>Company</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Role</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Status</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((app) => (
              <tr key={app.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>{app.company}</td>
                <td style={{ padding: '10px' }}>{app.role_title}</td>
                <td style={{ padding: '10px' }}>
                  <select
                    value={app.status}
                    onChange={(e) => handleStatusChange(app.id, e.target.value)}
                  >
                    <option value="applied">Applied</option>
                    <option value="interviewing">Interviewing</option>
                    <option value="offered">Offered</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td style={{ padding: '10px' }}>
                  <button onClick={() => handleDelete(app.id)} style={{ color: 'red' }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Dashboard