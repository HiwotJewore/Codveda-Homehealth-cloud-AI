import React, { useState, useEffect } from 'react';
import './DigitalHealthDashboard.css';

const DigitalHealthDashboard = () => {
  const [metrics, setMetrics] = useState({
    activePatients: 247,
    criticalAlerts: 3,
    fallRisk: 12,
    medicationAdherence: 94,
    homeVisits: 18,
    aiInsights: 156
  });

  const [patients] = useState([
    { name: 'Maria Rodriguez', heartRate: 72, bloodPressure: '120/80', activity: 'Active', status: 'Normal' },
    { name: 'James Wilson', heartRate: 95, bloodPressure: '140/90', activity: 'Moderate', status: 'Monitor' },
    { name: 'Eleanor Chen', heartRate: 110, bloodPressure: '160/95', activity: 'Low', status: 'Alert' },
    { name: 'Robert Johnson', heartRate: 68, bloodPressure: '115/75', activity: 'Active', status: 'Normal' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        activePatients: prev.activePatients + Math.floor(Math.random() * 3) - 1,
        aiInsights: prev.aiInsights + Math.floor(Math.random() * 3),
        medicationAdherence: 94 + (Math.random() * 4 - 2)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusClass = (status) => {
    switch(status) {
      case 'Normal': return 'status-normal';
      case 'Monitor': return 'status-warning';
      case 'Alert': return 'status-critical';
      default: return 'status-normal';
    }
  };

  const getVitalColor = (value, type) => {
    if (type === 'heartRate') {
      if (value > 100) return 'var(--healthcare-critical)';
      if (value > 90) return 'var(--healthcare-warning)';
      return 'var(--healthcare-secondary)';
    }
    return 'var(--healthcare-secondary)';
  };

  return (
    <div className="dashboard-container">
      {/* Demo Badge */}
      <div className="demo-badge">
        🎓 Codveda Level 1: Digital Health Dashboard
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>AI-Powered Home Healthcare Dashboard</h1>
          <p>Transforming PACE programs and remote patient monitoring with AWS cloud services, real-time analytics, and predictive AI for better health outcomes.</p>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="stat-number">94.7%</div>
              <div className="stat-label">Patient Satisfaction</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">25%</div>
              <div className="stat-label">ER Visit Reduction</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">System Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Metrics Dashboard */}
      <section className="dashboard">
        <div className="dashboard-container-inner">
          <h2 className="section-title">Real-Time Patient Metrics</h2>
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-header">
                <div className="metric-icon">👥</div>
                <div className="metric-title">Active Patients</div>
              </div>
              <div className="metric-value">{metrics.activePatients}</div>
              <div className="metric-description">Currently monitored in PACE program</div>
              <span className="status-indicator status-normal">All Systems Normal</span>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <div className="metric-icon">🚨</div>
                <div className="metric-title">Critical Alerts</div>
              </div>
              <div className="metric-value pulse">{metrics.criticalAlerts}</div>
              <div className="metric-description">Require immediate attention</div>
              <span className="status-indicator status-critical">Action Required</span>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <div className="metric-icon">📊</div>
                <div className="metric-title">Fall Risk Predictions</div>
              </div>
              <div className="metric-value">{metrics.fallRisk}</div>
              <div className="metric-description">AI-identified high-risk patients</div>
              <span className="status-indicator status-warning">Monitor Closely</span>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <div className="metric-icon">💊</div>
                <div className="metric-title">Medication Adherence</div>
              </div>
              <div className="metric-value">{metrics.medicationAdherence.toFixed(1)}%</div>
              <div className="metric-description">Average compliance rate</div>
              <span className="status-indicator status-normal">Excellent</span>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <div className="metric-icon">🏠</div>
                <div className="metric-title">Home Visits Today</div>
              </div>
              <div className="metric-value">{metrics.homeVisits}</div>
              <div className="metric-description">Scheduled and completed</div>
              <span className="status-indicator status-normal">On Schedule</span>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <div className="metric-icon">🤖</div>
                <div className="metric-title">AI Insights Generated</div>
              </div>
              <div className="metric-value">{metrics.aiInsights}</div>
              <div className="metric-description">Today's predictive analytics</div>
              <span className="status-indicator status-normal">Processing</span>
            </div>
          </div>
        </div>
      </section>

      {/* AWS Services Integration */}
      <section className="aws-services">
        <div className="dashboard-container-inner">
          <h2 className="section-title">AWS Healthcare Services Integration</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🧠</div>
              <h3>Amazon Bedrock</h3>
              <p>AI-powered health insights and predictive analytics for fall prevention and medication management</p>
            </div>

            <div className="service-card">
              <div className="service-icon">📱</div>
              <h3>AWS IoT Core</h3>
              <p>Real-time monitoring of wearable devices and home sensors for continuous patient care</p>
            </div>

            <div className="service-card">
              <div className="service-icon">🔒</div>
              <h3>AWS HealthLake</h3>
              <p>HIPAA-compliant data storage and analytics for patient health records and care coordination</p>
            </div>

            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3>Amazon SageMaker</h3>
              <p>Machine learning models for health outcome prediction and personalized care recommendations</p>
            </div>

            <div className="service-card">
              <div className="service-icon">🚀</div>
              <h3>AWS Lambda</h3>
              <p>Serverless functions for real-time alert processing and automated care workflows</p>
            </div>

            <div className="service-card">
              <div className="service-icon">📞</div>
              <h3>Amazon Connect</h3>
              <p>AI-powered patient communication and telehealth appointment scheduling</p>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Patient Monitoring */}
      <section className="monitoring-section">
        <div className="monitoring-dashboard">
          <h2 className="section-title">Live Patient Monitoring</h2>
          <div className="patient-list">
            <div className="patient-row header-row">
              <div>Patient Name</div>
              <div>Heart Rate</div>
              <div>Blood Pressure</div>
              <div>Activity Level</div>
              <div>Status</div>
            </div>
            {patients.map((patient, index) => (
              <div key={index} className="patient-row">
                <div className="patient-name">{patient.name}</div>
                <div className="vital-sign" style={{color: getVitalColor(patient.heartRate, 'heartRate')}}>
                  {patient.heartRate} BPM
                </div>
                <div className="vital-sign" style={{color: getVitalColor(patient.heartRate, 'bp')}}>
                  {patient.bloodPressure}
                </div>
                <div className="vital-sign" style={{color: 'var(--healthcare-secondary)'}}>
                  {patient.activity}
                </div>
                <div>
                  <span className={`status-indicator ${getStatusClass(patient.status)}`}>
                    {patient.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Codveda Skills Showcase */}
      <section className="skills-showcase">
        <div className="dashboard-container-inner">
          <h2 className="section-title">🎓 Codveda Technologies Skills Applied</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>📱 Responsive Design</h3>
              <p>Mobile-first CSS Grid and Flexbox layouts optimized for healthcare professionals</p>
            </div>
            <div className="skill-card">
              <h3>⚡ JavaScript ES6+</h3>
              <p>Real-time DOM manipulation, state management, and interactive user interfaces</p>
            </div>
            <div className="skill-card">
              <h3>🎨 Modern CSS3</h3>
              <p>CSS animations, custom properties, and healthcare-specific design patterns</p>
            </div>
            <div className="skill-card">
              <h3>🔄 Real-time Updates</h3>
              <p>Live data processing and dynamic content updates for critical healthcare metrics</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DigitalHealthDashboard;