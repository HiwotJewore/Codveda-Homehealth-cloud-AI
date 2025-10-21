import React, { useState, useEffect } from 'react';
import './PatientCareForms.css';

const PatientCareForms = () => {
  const [assessmentForm, setAssessmentForm] = useState({
    patientId: '',
    patientName: '',
    dateOfBirth: '',
    primaryDiagnosis: '',
    symptoms: [],
    riskLevel: ''
  });

  const [carePlanForm, setCarePlanForm] = useState({
    carePatientId: '',
    careProvider: '',
    visitType: '',
    bloodPressure: '',
    heartRate: '',
    temperature: '',
    oxygenSat: '',
    interventions: [],
    nextVisit: ''
  });

  const [validationMessages, setValidationMessages] = useState({});
  const [assessmentProgress, setAssessmentProgress] = useState(0);
  const [carePlanProgress, setCarePlanProgress] = useState(0);
  const [aiInsights, setAiInsights] = useState('');
  const [careRecommendations, setCareRecommendations] = useState('');
  const [showAssessmentInsights, setShowAssessmentInsights] = useState(false);
  const [showCareInsights, setShowCareInsights] = useState(false);

  const [stats, setStats] = useState({
    formsCompleted: 0,
    validationsPassed: 0,
    aiInsightsGenerated: 0,
    dataIntegrity: 100
  });

  const symptoms = [
    { id: 'fatigue', label: 'Fatigue' },
    { id: 'shortness-breath', label: 'Shortness of Breath' },
    { id: 'chest-pain', label: 'Chest Pain' },
    { id: 'dizziness', label: 'Dizziness' },
    { id: 'confusion', label: 'Confusion' },
    { id: 'falls', label: 'Recent Falls' }
  ];

  const interventions = [
    { id: 'medication-review', label: 'Medication Review' },
    { id: 'fall-prevention', label: 'Fall Prevention' },
    { id: 'nutrition', label: 'Nutrition Counseling' },
    { id: 'exercise', label: 'Exercise Program' },
    { id: 'social-support', label: 'Social Support' },
    { id: 'home-safety', label: 'Home Safety Assessment' }
  ];

  const validatePatientId = (id) => {
    const pattern = /^PAT-\d{4}$/;
    return pattern.test(id);
  };

  const calculateAge = (dateOfBirth) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const validateAge = (dateOfBirth) => {
    const age = calculateAge(dateOfBirth);
    return age >= 18 && age <= 120;
  };

  const handleAssessmentChange = (field, value) => {
    setAssessmentForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCarePlanChange = (field, value) => {
    setCarePlanForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSymptomChange = (symptomId, checked) => {
    setAssessmentForm(prev => ({
      ...prev,
      symptoms: checked 
        ? [...prev.symptoms, symptomId]
        : prev.symptoms.filter(s => s !== symptomId)
    }));
  };

  const handleInterventionChange = (interventionId, checked) => {
    setCarePlanForm(prev => ({
      ...prev,
      interventions: checked 
        ? [...prev.interventions, interventionId]
        : prev.interventions.filter(i => i !== interventionId)
    }));
  };

  const generateAIInsights = (diagnosis, symptoms) => {
    const insights = {
      'diabetes': 'Monitor blood glucose levels closely. Consider continuous glucose monitoring integration with AWS IoT.',
      'hypertension': 'Blood pressure monitoring recommended. AWS HealthLake can track trends and predict complications.',
      'heart-disease': 'Cardiac monitoring essential. Amazon SageMaker can predict heart failure risk based on symptoms.',
      'copd': 'Respiratory monitoring critical. AI can detect exacerbation patterns from symptom data.',
      'dementia': 'Cognitive assessment and fall prevention priority. AI can track behavioral patterns.',
      'arthritis': 'Mobility assessment important. Physical therapy and pain management focus.'
    };
    
    let baseInsight = insights[diagnosis] || 'Comprehensive assessment recommended based on patient profile.';
    
    if (symptoms.includes('falls')) {
      baseInsight += ' HIGH FALL RISK DETECTED - Immediate safety assessment required.';
    }
    
    if (symptoms.includes('confusion')) {
      baseInsight += ' Cognitive evaluation recommended.';
    }
    
    return baseInsight;
  };

  const generateCareRecommendations = (visitType, interventions) => {
    const recommendations = {
      'routine': 'Standard care protocol. Monitor vital signs and medication adherence.',
      'urgent': 'Immediate assessment required. Consider telehealth consultation if appropriate.',
      'follow-up': 'Review previous care plan effectiveness. Adjust interventions as needed.',
      'medication': 'Medication reconciliation and adherence review. Check for drug interactions.',
      'therapy': 'Physical therapy assessment. Monitor mobility and pain levels.',
      'social': 'Social determinants evaluation. Connect with community resources.'
    };
    
    let baseRec = recommendations[visitType] || 'Comprehensive care assessment recommended.';
    
    if (interventions.includes('fall-prevention')) {
      baseRec += ' Implement fall prevention strategies immediately.';
    }
    
    return baseRec;
  };

  useEffect(() => {
    // Validate assessment form
    let validFields = 0;
    const totalFields = 4;
    const newValidations = {};

    if (validatePatientId(assessmentForm.patientId)) {
      newValidations.patientId = { type: 'success', message: 'Valid patient ID format' };
      validFields++;
    } else if (assessmentForm.patientId) {
      newValidations.patientId = { type: 'error', message: 'Patient ID should be in format: PAT-XXXX' };
    }

    if (assessmentForm.patientName.length >= 2) {
      newValidations.patientName = { type: 'success', message: 'Valid patient name' };
      validFields++;
    } else if (assessmentForm.patientName) {
      newValidations.patientName = { type: 'error', message: 'Name must be at least 2 characters' };
    }

    if (validateAge(assessmentForm.dateOfBirth)) {
      const age = calculateAge(assessmentForm.dateOfBirth);
      newValidations.dateOfBirth = { type: 'success', message: `Valid date of birth (Age: ${age})` };
      validFields++;
    } else if (assessmentForm.dateOfBirth) {
      newValidations.dateOfBirth = { type: 'error', message: 'Patient must be 18+ years old' };
    }

    if (assessmentForm.primaryDiagnosis) {
      newValidations.primaryDiagnosis = { type: 'success', message: 'Primary diagnosis selected' };
      validFields++;
    }

    setValidationMessages(newValidations);
    setAssessmentProgress((validFields / totalFields) * 100);

    if (validFields >= 3) {
      const insights = generateAIInsights(assessmentForm.primaryDiagnosis, assessmentForm.symptoms);
      setAiInsights(insights);
      setShowAssessmentInsights(true);
      setStats(prev => ({ ...prev, aiInsightsGenerated: prev.aiInsightsGenerated + 1 }));
    }

    setStats(prev => ({ ...prev, validationsPassed: validFields }));
  }, [assessmentForm]);

  useEffect(() => {
    // Validate care plan form
    let validFields = 0;
    const totalFields = 5;

    if (validatePatientId(carePlanForm.carePatientId)) validFields++;
    if (carePlanForm.careProvider.length >= 2) validFields++;
    if (carePlanForm.visitType) validFields++;
    if (carePlanForm.bloodPressure || carePlanForm.heartRate) validFields += 2;

    setCarePlanProgress((validFields / totalFields) * 100);

    if (validFields >= 3) {
      const recommendations = generateCareRecommendations(carePlanForm.visitType, carePlanForm.interventions);
      setCareRecommendations(recommendations);
      setShowCareInsights(true);
    }
  }, [carePlanForm]);

  const submitAssessment = (e) => {
    e.preventDefault();
    setStats(prev => ({ ...prev, formsCompleted: prev.formsCompleted + 1 }));
    alert('Patient Assessment submitted successfully!\n\nData has been securely stored in AWS HealthLake and processed by AI for risk assessment.');
  };

  const submitCarePlan = (e) => {
    e.preventDefault();
    setStats(prev => ({ ...prev, formsCompleted: prev.formsCompleted + 1 }));
    alert('Care Plan updated successfully!\n\nAI-powered recommendations have been generated and the care team has been notified.');
  };

  return (
    <div className="forms-container">
      {/* Demo Badge */}
      <div className="demo-badge">
        🎓 Codveda Level 2: Patient Care Forms with AI Validation
      </div>

      {/* Header */}
      <div className="forms-header">
        <h1>🏥 Patient Care Forms System</h1>
        <p>HIPAA-compliant patient assessment and care coordination forms with real-time validation, AWS integration, and AI-powered health insights for PACE programs and remote monitoring.</p>
      </div>

      {/* Forms Grid */}
      <div className="forms-grid">
        {/* Patient Assessment Form */}
        <div className="form-container">
          <div className="form-header">
            <div className="form-icon">👤</div>
            <div>
              <div className="form-title">Patient Assessment</div>
              <div className="form-subtitle">Comprehensive health evaluation and risk assessment</div>
            </div>
          </div>

          <form onSubmit={submitAssessment}>
            <div className="form-group">
              <label className="form-label">Patient ID <span className="required">*</span></label>
              <input 
                type="text" 
                className={`form-input ${validationMessages.patientId?.type === 'success' ? 'valid' : validationMessages.patientId?.type === 'error' ? 'invalid' : ''}`}
                placeholder="Enter patient ID (PAT-1234)" 
                value={assessmentForm.patientId}
                onChange={(e) => handleAssessmentChange('patientId', e.target.value)}
                required 
              />
              {validationMessages.patientId && (
                <div className={`validation-message ${validationMessages.patientId.type}`}>
                  {validationMessages.patientId.message}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Full Name <span className="required">*</span></label>
              <input 
                type="text" 
                className={`form-input ${validationMessages.patientName?.type === 'success' ? 'valid' : validationMessages.patientName?.type === 'error' ? 'invalid' : ''}`}
                placeholder="Enter patient full name" 
                value={assessmentForm.patientName}
                onChange={(e) => handleAssessmentChange('patientName', e.target.value)}
                required 
              />
              {validationMessages.patientName && (
                <div className={`validation-message ${validationMessages.patientName.type}`}>
                  {validationMessages.patientName.message}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Date of Birth <span className="required">*</span></label>
              <input 
                type="date" 
                className={`form-input ${validationMessages.dateOfBirth?.type === 'success' ? 'valid' : validationMessages.dateOfBirth?.type === 'error' ? 'invalid' : ''}`}
                value={assessmentForm.dateOfBirth}
                onChange={(e) => handleAssessmentChange('dateOfBirth', e.target.value)}
                required 
              />
              {validationMessages.dateOfBirth && (
                <div className={`validation-message ${validationMessages.dateOfBirth.type}`}>
                  {validationMessages.dateOfBirth.message}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Primary Diagnosis <span className="required">*</span></label>
              <select 
                className="form-select" 
                value={assessmentForm.primaryDiagnosis}
                onChange={(e) => handleAssessmentChange('primaryDiagnosis', e.target.value)}
                required
              >
                <option value="">Select primary diagnosis</option>
                <option value="diabetes">Diabetes Mellitus</option>
                <option value="hypertension">Hypertension</option>
                <option value="heart-disease">Heart Disease</option>
                <option value="copd">COPD</option>
                <option value="dementia">Dementia/Alzheimer's</option>
                <option value="arthritis">Arthritis</option>
                <option value="other">Other</option>
              </select>
              {validationMessages.primaryDiagnosis && (
                <div className={`validation-message ${validationMessages.primaryDiagnosis.type}`}>
                  {validationMessages.primaryDiagnosis.message}
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Current Symptoms</label>
              <div className="checkbox-group">
                {symptoms.map(symptom => (
                  <div key={symptom.id} className="checkbox-item">
                    <input 
                      type="checkbox" 
                      id={symptom.id}
                      checked={assessmentForm.symptoms.includes(symptom.id)}
                      onChange={(e) => handleSymptomChange(symptom.id, e.target.checked)}
                    />
                    <label htmlFor={symptom.id}>{symptom.label}</label>
                  </div>
                ))}
              </div>
            </div>

            <div className="progress-bar">
              <div className="progress-fill" style={{width: `${assessmentProgress}%`}}></div>
            </div>

            {showAssessmentInsights && (
              <div className="ai-insights show">
                <h4>AI Health Insights</h4>
                <p>{aiInsights}</p>
              </div>
            )}

            <button type="submit" className="submit-btn">Submit Assessment</button>
          </form>
        </div>

        {/* Care Plan Form */}
        <div className="form-container">
          <div className="form-header">
            <div className="form-icon">📋</div>
            <div>
              <div className="form-title">Care Plan Update</div>
              <div className="form-subtitle">Treatment plan and medication management</div>
            </div>
          </div>

          <form onSubmit={submitCarePlan}>
            <div className="form-group">
              <label className="form-label">Patient ID <span className="required">*</span></label>
              <input 
                type="text" 
                className="form-input"
                placeholder="Enter patient ID (PAT-1234)" 
                value={carePlanForm.carePatientId}
                onChange={(e) => handleCarePlanChange('carePatientId', e.target.value)}
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Care Provider <span className="required">*</span></label>
              <input 
                type="text" 
                className="form-input"
                placeholder="Enter provider name" 
                value={carePlanForm.careProvider}
                onChange={(e) => handleCarePlanChange('careProvider', e.target.value)}
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Visit Type <span className="required">*</span></label>
              <select 
                className="form-select"
                value={carePlanForm.visitType}
                onChange={(e) => handleCarePlanChange('visitType', e.target.value)}
                required
              >
                <option value="">Select visit type</option>
                <option value="routine">Routine Check-up</option>
                <option value="urgent">Urgent Care</option>
                <option value="follow-up">Follow-up</option>
                <option value="medication">Medication Review</option>
                <option value="therapy">Physical Therapy</option>
                <option value="social">Social Services</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Vital Signs</label>
              <div className="vitals-grid">
                <input 
                  type="text" 
                  className="form-input"
                  placeholder="Blood Pressure (120/80)"
                  value={carePlanForm.bloodPressure}
                  onChange={(e) => handleCarePlanChange('bloodPressure', e.target.value)}
                />
                <input 
                  type="text" 
                  className="form-input"
                  placeholder="Heart Rate (BPM)"
                  value={carePlanForm.heartRate}
                  onChange={(e) => handleCarePlanChange('heartRate', e.target.value)}
                />
                <input 
                  type="text" 
                  className="form-input"
                  placeholder="Temperature (°F)"
                  value={carePlanForm.temperature}
                  onChange={(e) => handleCarePlanChange('temperature', e.target.value)}
                />
                <input 
                  type="text" 
                  className="form-input"
                  placeholder="Oxygen Sat (%)"
                  value={carePlanForm.oxygenSat}
                  onChange={(e) => handleCarePlanChange('oxygenSat', e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Care Interventions</label>
              <div className="checkbox-group">
                {interventions.map(intervention => (
                  <div key={intervention.id} className="checkbox-item">
                    <input 
                      type="checkbox" 
                      id={intervention.id}
                      checked={carePlanForm.interventions.includes(intervention.id)}
                      onChange={(e) => handleInterventionChange(intervention.id, e.target.checked)}
                    />
                    <label htmlFor={intervention.id}>{intervention.label}</label>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Next Visit Date</label>
              <input 
                type="date" 
                className="form-input"
                value={carePlanForm.nextVisit}
                onChange={(e) => handleCarePlanChange('nextVisit', e.target.value)}
              />
            </div>

            <div className="progress-bar">
              <div className="progress-fill" style={{width: `${carePlanProgress}%`}}></div>
            </div>

            {showCareInsights && (
              <div className="ai-insights show">
                <h4>Care Recommendations</h4>
                <p>{careRecommendations}</p>
              </div>
            )}

            <button type="submit" className="submit-btn">Update Care Plan</button>
          </form>
        </div>
      </div>

      {/* Form Statistics */}
      <div className="form-stats">
        <div className="stat-item">
          <div className="stat-value">{stats.formsCompleted}</div>
          <div className="stat-label">Forms Completed</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{stats.validationsPassed}</div>
          <div className="stat-label">Validations Passed</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{stats.aiInsightsGenerated}</div>
          <div className="stat-label">AI Insights Generated</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{stats.dataIntegrity}%</div>
          <div className="stat-label">Data Integrity</div>
        </div>
      </div>

      {/* Codveda Skills Showcase */}
      <section className="skills-showcase">
        <h2 className="section-title">🎓 Codveda Level 2 Skills: Advanced Form Handling & Validation</h2>
        <div className="skills-grid">
          <div className="skill-card">
            <h3>📝 Real-time Validation</h3>
            <p>JavaScript event handling and regex patterns for instant user feedback</p>
          </div>
          <div className="skill-card">
            <h3>🔄 State Management</h3>
            <p>Complex form state handling with React hooks and controlled components</p>
          </div>
          <div className="skill-card">
            <h3>🎨 Dynamic UI Updates</h3>
            <p>Conditional rendering and CSS classes based on validation states</p>
          </div>
          <div className="skill-card">
            <h3>🤖 AI Integration</h3>
            <p>Frontend presentation of backend AI insights with smooth animations</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PatientCareForms;