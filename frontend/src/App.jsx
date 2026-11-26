import { useEffect, useState } from 'react';
import './App.css';

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [customerName, setCustomerName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState(null);
  const [isSubmitting,setisSubmitting]=useState(false)



  useEffect(() => {
    async function loadTickets() {
      try {
        setLoading(true);
        setError(null);

        const url =
          filter === 'ALL'
            ? '/tickets'
            : `/tickets?status=${filter}`;

        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const data = await res.json();
        setTickets(data);
       
        

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadTickets();
  }, [filter]);

  async function handleCreateTicket(e) {
    e.preventDefault();
    setFormError(null);
    setisSubmitting(true)

    try {
      
      const res = await fetch('/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerName, subject, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `Failed to create ticket (${res.status})`);
      }

      setTickets((prev) =>
        filter === 'ALL' || filter === data.status ? [data, ...prev] : prev
      );
      setCustomerName('');
      setSubject('');
      setMessage('');
   
    
    } catch (err) {
      setFormError(err.message);
    }
    finally {
  setisSubmitting(false);
}
  }

  async function toggleStatus(ticket) {

    const nextStatus = ticket.status === 'OPEN' ? 'CLOSED' : 'OPEN';

    try {
      const res = await fetch(`/tickets/${ticket.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (!res.ok) {
        throw new Error(`Failed to update ticket (${res.status})`);
      }

      const updated = await res.json();
      setTickets((prev) =>
        prev
          .map((t) => (t.id === updated.id ? updated : t))
          .filter((t) => filter === 'ALL' || t.status === filter)
      );
      //setALLticket((prev)=>prev.map((t)=>(t.id===updated.id?updated:t)));

    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p className="status-message">Loading tickets...</p>;
  if (error) return <p className="status-message">Error: {error}</p>;
 

  return (
    <main className="container">
      <h1>Support Tickets</h1>

      <form className="ticket-form" onSubmit={handleCreateTicket}noValidate>
        <h2>New Ticket</h2>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="customerName">Customer Name</label>
            <input
              id="customerName"
              type="text"
              placeholder="e.g. Sarah Khan"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              type="text"
              placeholder="e.g. Billing issue"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            placeholder="Describe the issue..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            
          />

        </div>

        {formError && <p className="form-error">{formError}</p>}

        <button type="submit" className="btn-primary" disabled={isSubmitting}>
        {isSubmitting ? 'Creating...' : 'Create Ticket'}
        </button>
      </form>

      <div className="filter-bar">
        {['ALL', 'OPEN', 'CLOSED'].map((statusOption) => {

          return (
            <button
              key={statusOption}
              type="button"
              className={`filter-btn ${filter === statusOption ? 'active' : ''}`}
              onClick={() => setFilter(statusOption)}
            >
             {[statusOption]}
            </button>
          );
        })}
      </div>

      <div className="table-wrapper">
        {tickets.length === 0 ? (
          <p className="empty-state">No tickets found for this filter.</p>
        ) : (
          <table className="tickets-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Subject</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>

              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.customerName}</td>
                  <td>{ticket.subject}</td>
                  <td>
                    <span
                      className={`badge ${ticket.status === 'OPEN' ? 'badge-open' : 'badge-closed'
                        }`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td>{new Date(ticket.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      type="button"
                      className="btn-action"
                      onClick={() => toggleStatus(ticket)}
                    >
                      {ticket.status === 'OPEN' ? 'Close' : 'Reopen'}
                    </button>
                  </td>
                  <td>

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}