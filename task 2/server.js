const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const DATA_FILE = path.join(__dirname, 'employees.json');

function readEmployees() {
    if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function writeEmployees(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/employees', (req, res) => {
    const employees = readEmployees();
    const newEmp = { _id: Date.now().toString(), ...req.body };
    employees.unshift(newEmp);
    writeEmployees(employees);
    res.status(201).json(newEmp);
});

app.get('/api/employees', (req, res) => {
    res.json(readEmployees());
});

app.put('/api/employees/:id', (req, res) => {
    const employees = readEmployees();
    const index = employees.findIndex(e => e._id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Employee not found' });
    employees[index] = { ...employees[index], ...req.body };
    writeEmployees(employees);
    res.json(employees[index]);
});

app.delete('/api/employees/:id', (req, res) => {
    let employees = readEmployees();
    employees = employees.filter(e => e._id !== req.params.id);
    writeEmployees(employees);
    res.json({ message: 'Deleted successfully' });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));