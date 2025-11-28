import React, { useReducer } from 'react';

// 1. Initial State
const initialStudents = [
  { id: 1, name: 'Alice', status: 'Pending' },
  { id: 2, name: 'Bob', status: 'Pending' },
  { id: 3, name: 'Charlie', status: 'Pending' },
];

// 2. Action Types
const ACTION = {
  PRESENT: 'present',
  ABSENT: 'absent',
  RESET: 'reset',
};

// 3. Reducer Function
const attendanceReducer = (state, action) => {
  switch (action.type) {
    case ACTION.PRESENT:
    case ACTION.ABSENT:
      return state.map(student => {
        if (student.id === action.payload.id) {
          // Set status based on the action type
          return { ...student, status: action.type === ACTION.PRESENT ? 'Present' : 'Absent' };
        }
        return student;
      });

    case ACTION.RESET:
      return state.map(student => ({
        ...student,
        status: 'Pending',
      }));

    default:
      return state;
  }
};

// 4. Component
const SimpleAttendanceApp = () => {
  const [students, dispatch] = useReducer(attendanceReducer, initialStudents);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Minimal Attendance Tracker</h2>
      
      {/* Reset Button */}
      <button 
        onClick={() => dispatch({ type: ACTION.RESET })}
        style={{ marginBottom: '20px', backgroundColor: '#ffc107', border: 'none', padding: '10px' }}
      >
        Reset All
      </button>

      {/* Student List and Controls */}
      {students.map(student => (
        <div 
          key={student.id} 
          style={{ display: 'flex', alignItems: 'center', margin: '10px 0', border: '1px solid #ccc', padding: '10px' }}
        >
          <span style={{ flexGrow: 1, fontWeight: 'bold' }}>{student.name}</span>
          
          <button
            onClick={() => dispatch({ type: ACTION.PRESENT, payload: { id: student.id } })}
            disabled={student.status === 'Present'}
            style={{ backgroundColor: '#4CAF50', color: 'white', marginRight: '5px' }}
          >
            P
          </button>
          
          <button
            onClick={() => dispatch({ type: ACTION.ABSENT, payload: { id: student.id } })}
            disabled={student.status === 'Absent'}
            style={{ backgroundColor: '#f44336', color: 'white' }}
          >
            A
          </button>
        </div>
      ))}

      {/* Final Summary Table */}
      <h3 style={{ marginTop: '30px' }}>Attendance Summary</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{student.name}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{student.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SimpleAttendanceApp;