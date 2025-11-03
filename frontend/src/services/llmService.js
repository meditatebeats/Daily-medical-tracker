// A mock service to simulate a Large Language Model (LLM) for parsing voice commands.

export const parseCommand = (command) => {
  command = command.toLowerCase();

  // "add medication [name] with dosage [dosage]"
  const addMedicationRegex = /add medication (.*) with dosage (.*)/;
  const addMedicationMatch = command.match(addMedicationRegex);
  if (addMedicationMatch) {
    return {
      intent: 'add_medication',
      entities: {
        name: addMedicationMatch[1],
        dosage: addMedicationMatch[2],
        status: 'active',
      },
    };
  }

  // "add vital [type] of [value]"
  const addVitalRegex = /add vital (.*) of (.*)/;
  const addVitalMatch = command.match(addVitalRegex);
  if (addVitalMatch) {
    return {
      intent: 'add_vital',
      entities: {
        type: addVitalMatch[1],
        value: addVitalMatch[2],
      },
    };
  }

  // "update medication [name] to [status]"
  const updateMedicationRegex = /update medication (.*) to (.*)/;
  const updateMedicationMatch = command.match(updateMedicationRegex);
  if (updateMedicationMatch) {
    return {
      intent: 'update_medication_status',
      entities: {
        name: updateMedicationMatch[1],
        status: updateMedicationMatch[2],
      },
    };
  }

  return { intent: 'unknown' };
};
