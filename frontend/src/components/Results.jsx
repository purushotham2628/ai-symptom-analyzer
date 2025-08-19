import React from 'react'
import { Link } from 'react-router-dom'

function Results({ analysis, onNewSearch }) {
  if (!analysis) return null

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'low':
        return 'severity-low'
      case 'medium':
      case 'moderate':
        return 'severity-medium'
      case 'high':
      case 'severe':
        return 'severity-high'
      default:
        return 'severity-medium'
    }
  }

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>Analysis Results</h2>
        <div className={`severity-badge ${getSeverityColor(analysis.severity)}`}>
          {analysis.severity || 'Medium'} Priority
        </div>
      </div>

      {analysis.possibleConditions && analysis.possibleConditions.length > 0 && (
        <div className="conditions-section">
          <h3>Possible Conditions</h3>
          <div className="conditions-list">
            {analysis.possibleConditions.map((condition, index) => (
              <div key={index} className="condition-card">
                <h4>{condition.name}</h4>
                <p>{condition.description}</p>
                {condition.probability && (
                  <div className="probability">
                    Likelihood: {condition.probability}%
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {analysis.recommendations && (
        <div className="recommendations-section">
          <h3>Recommendations</h3>
          <div className="recommendations-list">
            {analysis.recommendations.map((rec, index) => (
              <div key={index} className="recommendation-item">
                <span className="recommendation-icon">💡</span>
                <p>{rec}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {analysis.urgency && (
        <div className="urgency-section">
          <h3>Urgency Level</h3>
          <p className={`urgency-text ${getSeverityColor(analysis.urgency)}`}>
            {analysis.urgency}
          </p>
        </div>
      )}

      <div className="action-buttons">
        <Link to="/doctors" className="btn btn-primary">
          Find Nearby Doctors
        </Link>
        <button onClick={onNewSearch} className="btn btn-outline">
          New Search
        </button>
      </div>

      <div className="medical-disclaimer">
        <h4>⚠️ Important Medical Disclaimer</h4>
        <p>
          This AI analysis is for informational purposes only and should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </p>
      </div>
    </div>
  )
}

export default Results