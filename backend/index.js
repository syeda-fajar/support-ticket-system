const express = require('express');
const app = express();
const PORT = 3000;
const cors = require('cors');
app.use(cors());

const tickets = [
  {
    id: 1,
    customerName: "Sarah",
    subject: "Cannot reset password",
    message: "The password reset link expires immediately after clicking it.",
    status: "OPEN",
    createdAt: "2026-11-24T09:15:00.000Z"
  },
  {
    id: 2,
    customerName: "Daniel",
    subject: "Duplicate charge on invoice",
    message: "My card was billed twice for this month's subscription.",
    status: "OPEN",
    createdAt: "2026-11-25T14:30:00.000Z"
  },
  {
    id: 3,
    customerName: "Emily",
    subject: "Unable to export report to CSV",
    message: "Clicking Export CSV on the analytics page returns a blank file.",
    status: "CLOSED",
    createdAt: "2026-11-26T08:00:00.000Z"
  }
];
let nextId = 4
app.use(express.json());
app.get('/tickets', (req, res) => {
    const { status } = req.query;
    let results = [...tickets];
    if (status) {
        results = results.filter((ticket) =>
            ticket.status.toLowerCase() === status.toLowerCase());
    }
    results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(results);

});

app.post('/tickets', (req, res) => {
    const { customerName, subject, message } = req.body;
    if (
        typeof customerName !== 'string' ||
        !customerName.trim() ||
        customerName.trim().length > 100
    ) {
        return res.status(400).json({ error: 'customerName must be a string up to 100 characters' });
    }

    if (
        typeof subject !== 'string' ||
        !subject.trim() ||
        subject.trim().length > 100
    ) {
        return res.status(400).json({ error: 'subject must be a string up to 100 characters' });
    }

    if (
        typeof message !== 'string' ||
        !message.trim() ||
        message.trim().length > 1000
    ) {
        return res.status(400).json({ error: 'message must be a string up to 1000 characters' });
    }

    const ticket = {
        id: nextId++,
        customerName: customerName.trim(),
        subject: subject.trim(),
        message: message.trim(),
        status: 'OPEN',
        createdAt: new Date().toISOString()
    };
    tickets.push(ticket);
    return res.status(201).json(ticket);
});

app.patch('/tickets/:id', (req, res) => {
    const id = Number(req.params.id);
    const { status } = req.body
    const ticket = tickets.find((t) => t.id === id);
    if (!ticket) {
        return res.status(404).json({ error: 'Ticket not found' });
    }
    if (status !== "OPEN" && status !== "CLOSED") {
        return res.status(400).json({ error: 'status must be OPEN or CLOSED' })
    }
    ticket.status = status;
    return res.status(200).json(ticket);


});


if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

module.exports = app;