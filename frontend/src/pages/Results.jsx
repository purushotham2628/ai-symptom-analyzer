import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Results from '../components/Results'

function ResultsPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [analysis, setAnalysis] = useState(null)

  useEffect(() => {
    // Get analysis data from navigation state
    if (location.state && location.state.analysis) {
      setAnalysis(location.state.analysis)
    } else {
      // If no analysis data, redirect to home
      navigate('/')
    }
  }, [location.state, navigate])

  const handleNewSearch = () => {
    navigate('/')
  }

  if (!analysis) {
    return (
      <div className="page">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading results...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="container">
        <Results analysis={analysis} onNewSearch={handleNewSearch} />
      </div>
    </div>
  )
}

export default ResultsPage