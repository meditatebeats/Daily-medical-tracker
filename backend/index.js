const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

// In-memory data storage
let medications = [
  { id: 1, name: 'Lisinopril', dosage: '10mg', status: 'active' },
  { id: 2, name: 'Metformin', dosage: '500mg', status: 'active' },
];

let vitals = [
    { id: 1, type: 'Blood Pressure', value: '120/80', timestamp: new Date().toISOString() },
    { id: 2, type: 'Heart Rate', value: '72 bpm', timestamp: new Date().toISOString() },
];

// --- Medications API ---
app.get('/api/medications', (req, res) => {
  res.json(medications);
});

app.post('/api/medications', (req, res) => {
  const newMedication = { id: Date.now(), ...req.body };
  medications.push(newMedication);
  res.status(201).json(newMedication);
});

app.put('/api/medications/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const medicationIndex = medications.findIndex(med => med.id == id);

  if (medicationIndex !== -1) {
    medications[medicationIndex].status = status;
    res.json(medications[medicationIndex]);
  } else {
    res.status(404).json({ message: 'Medication not found' });
  }
});

// --- Vitals API ---
app.get('/api/vitals', (req, res) => {
    res.json(vitals);
});

app.post('/api/vitals', (req, res) => {
    const newVital = { id: Date.now(), ...req.body, timestamp: new Date().toISOString() };
    vitals.push(newVital);
    res.status(201).json(newVital);
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
