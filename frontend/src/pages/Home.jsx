import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SymptomForm from '../components/SymptomForm'
import Results from '../components/Results'
import ApiService from '../services/api'
import { useAuth } from '../contexts/AuthContext'

function Home() {
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { currentUser } = useAuth()
  const navigate = useNavigate()

  const handleSymptomSubmit = async (formData) => {
    setLoading(true)
    setError(null)
    
    try {
      const result = await ApiService.analyzeSymptoms(
        formData.symptoms,
        currentUser?.uid
      )

      // Extract analysis from response
      const analysisData = result.success ? result.analysis : result
      setAnalysis(analysisData)

      console.log('Analysis result:', analysisData)
      
      // Save query to database if user is logged in
      if (currentUser) {
        try {
          await ApiService.saveQuery({
            userId: currentUser.uid,
            symptoms: formData.symptoms,
            age: formData.age,
            gender: formData.gender,
            analysis: result,
            timestamp: new Date().toISOString()
          })
        } catch (saveError) {
          console.error('Failed to save query:', saveError)
        }
      }
    } catch (err) {
      setError('Failed to analyze symptoms. Please try again.')
      console.error('Analysis error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleNewSearch = () => {
    setAnalysis(null)
    setError(null)
  }

  return (
    <div className="page">
      <div className="container">
        {!analysis ? (
          <div className="home-content">
            <div className="hero-section">
              <h1>AI Health Symptom Checker</h1>
              <p className="hero-subtitle">
                Get instant AI-powered analysis of your symptoms and find nearby healthcare providers
              </p>
            </div>

            {error && (
              <div className="error-message">
                <p>{error}</p>
              </div>
            )}

            <div className="form-section">
              <SymptomForm onSubmit={handleSymptomSubmit} loading={loading} />
            </div>

            <div className="features-section">
              <h2>How it works</h2>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">🤖</div>
                  <h3>AI Analysis</h3>
                  <p>Advanced AI analyzes your symptoms and provides possible conditions with severity levels</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">🏥</div>
                  <h3>Find Doctors</h3>
                  <p>Locate nearby hospitals, clinics, and healthcare providers using Google Maps</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">📱</div>
                  <h3>Save History</h3>
                  <p>Keep track of your health queries and analysis results over time</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Results analysis={analysis} onNewSearch={handleNewSearch} />
        )}
      </div>
    </div>
  )
}

export default Home