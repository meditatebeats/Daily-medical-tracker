import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  IconButton,
} from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import { parseCommand } from '../services/llmService';

const MainPanel = () => {
  const [medications, setMedications] = useState([]);
  const [vitals, setVitals] = useState([]);
  const [newMedication, setNewMedication] = useState({ name: '', dosage: '', status: 'active' });
  const [newVital, setNewVital] = useState({ type: '', value: '' });
  const [isListening, setIsListening] = useState(false);
  const [voiceCommand, setVoiceCommand] = useState('');

  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

  recognition.onresult = (event) => {
    const command = event.results[0][0].transcript;
    setVoiceCommand(command);
    const parsedCommand = parseCommand(command);
    executeCommand(parsedCommand);
  };

  recognition.onend = () => {
    setIsListening(false);
  };

  useEffect(() => {
    fetchMedications();
    fetchVitals();
  }, []);

  const fetchMedications = () => {
    axios.get('/api/medications')
      .then(response => setMedications(response.data))
      .catch(error => console.error('Error fetching medications:', error));
  };

  const fetchVitals = () => {
    axios.get('/api/vitals')
      .then(response => setVitals(response.data))
      .catch(error => console.error('Error fetching vitals:', error));
  };

  const handleMedicationChange = (e) => {
    setNewMedication({ ...newMedication, [e.target.name]: e.target.value });
  };

  const handleVitalChange = (e) => {
    setNewVital({ ...newVital, [e.target.name]: e.target.value });
  };

  const addMedication = (medication) => {
    axios.post('/api/medications', medication)
      .then(() => {
        fetchMedications();
        setNewMedication({ name: '', dosage: '', status: 'active' });
      })
      .catch(error => console.error('Error adding medication:', error));
  };

  const addVital = (vital) => {
    axios.post('/api/vitals', vital)
      .then(() => {
        fetchVitals();
        setNewVital({ type: '', value: '' });
      })
      .catch(error => console.error('Error adding vital:', error));
  };

  const updateMedicationStatus = (id, status) => {
    axios.put(`/api/medications/${id}`, { status })
      .then(() => fetchMedications())
      .catch(error => console.error('Error updating medication status:', error));
  };

  const executeCommand = (parsedCommand) => {
    if (parsedCommand.intent === 'add_medication') {
      addMedication(parsedCommand.entities);
    } else if (parsedCommand.intent === 'add_vital') {
      addVital(parsedCommand.entities);
    } else if (parsedCommand.intent === 'update_medication_status') {
        const medicationToUpdate = medications.find(med => med.name.toLowerCase() === parsedCommand.entities.name.toLowerCase());
        if (medicationToUpdate) {
            updateMedicationStatus(medicationToUpdate.id, parsedCommand.entities.status);
        } else {
            console.error(`Medication with name ${parsedCommand.entities.name} not found.`);
        }
    }
  };

  const toggleListen = () => {
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
    setIsListening(!isListening);
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Medical Tracking Dashboard
      </Typography>
      <IconButton onClick={toggleListen} color={isListening ? 'secondary' : 'primary'}>
        <MicIcon />
      </IconButton>
      {voiceCommand && <Typography>Last command: {voiceCommand}</Typography>}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2">Medications</Typography>
              {medications.map(med => (
                <div key={med.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                  <Typography style={{ flexGrow: 1 }}>{med.name} - {med.dosage} ({med.status})</Typography>
                  <FormControl size="small">
                    <Select
                      value={med.status}
                      onChange={(e) => updateMedicationStatus(med.id, e.target.value)}
                    >
                      <MenuItem value="active">Active</MenuItem>
                      <MenuItem value="inactive">Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </div>
              ))}
              <form onSubmit={(e) => { e.preventDefault(); addMedication(newMedication); }}>
                <TextField name="name" value={newMedication.name} onChange={handleMedicationChange} placeholder="Name" required fullWidth margin="normal" />
                <TextField name="dosage" value={newMedication.dosage} onChange={handleMedicationChange} placeholder="Dosage" required fullWidth margin="normal" />
                <Button type="submit" variant="contained" color="primary">Add Medication</Button>
              </form>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2">Vitals</Typography>
              {vitals.map(vital => (
                <Typography key={vital.id}>{vital.type}: {vital.value}</Typography>
              ))}
              <form onSubmit={(e) => { e.preventDefault(); addVital(newVital); }}>
                <TextField name="type" value={newVital.type} onChange={handleVitalChange} placeholder="Type" required fullWidth margin="normal" />
                <TextField name="value" value={newVital.value} onChange={handleVitalChange} placeholder="Value" required fullWidth margin="normal" />
                <Button type="submit" variant="contained" color="primary">Add Vital</Button>
              </form>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default MainPanel;
