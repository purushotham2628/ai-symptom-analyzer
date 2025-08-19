import React, { useState } from 'react'

function SymptomForm({ onSubmit, loading }) {
  const [symptoms, setSymptoms] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!symptoms.trim()) return
    
    onSubmit({
      symptoms: symptoms.trim(),
      age: age || null,
      gender: gender || null
    })
  }

  return (
    <form onSubmit={handleSubmit} className="symptom-form">
      <div className="form-group">
        <label htmlFor="symptoms" className="form-label">
          Describe your symptoms *
        </label>
        <textarea
          id="symptoms"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          placeholder="Please describe your symptoms in detail (e.g., headache, fever, cough, fatigue...)"
          className="form-textarea"
          rows="4"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="age" className="form-label">Age (optional)</label>
          <input
            type="number"
            id="age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="25"
            className="form-input"
            min="1"
            max="120"
          />
        </div>

        <div className="form-group">
          <label htmlFor="gender" className="form-label">Gender (optional)</label>
          <select
            id="gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="form-select"
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <button 
        type="submit" 
        className="btn btn-primary btn-large"
        disabled={loading || !symptoms.trim()}
      >
        {loading ? 'Analyzing...' : 'Analyze Symptoms'}
      </button>

      <p className="disclaimer">
        <strong>Disclaimer:</strong> This tool is for informational purposes only and should not replace professional medical advice. Always consult with a healthcare provider for proper diagnosis and treatment.
      </p>
    </form>
  )
}

export default SymptomForm