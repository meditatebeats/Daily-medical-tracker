import { render, screen } from '@testing-library/react';
import App from './App';
import axios from 'axios';

jest.mock('axios');

const mockSpeechRecognition = jest.fn(() => ({
  start: jest.fn(),
  stop: jest.fn(),
  onresult: jest.fn(),
  onend: jest.fn(),
}));

window.SpeechRecognition = mockSpeechRecognition;
window.webkitSpeechRecognition = mockSpeechRecognition;


test('renders dashboard title', () => {
  axios.get.mockResolvedValue({ data: [] });
  render(<App />);
  const titleElement = screen.getByText(/Medical Tracking Dashboard/i);
  expect(titleElement).toBeInTheDocument();
});
