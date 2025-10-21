import React, { useState, useEffect } from 'react';
import './HealthcareMetrics.css';

const HealthcareMetrics = () => {
  const [counters, setCounters] = useState({
    activePatients: 1247,
    dailyVisits: 89,
    aiPredictions: 156,
    medicationAlerts: 23,
    fallPrevention: 12,
    telehealth: 34
  });

  const [metrics, setMetrics] = useState({
    patientSatisfaction: 94.7,
    careQuality: 4.8,
    responseTime: 2.3,
    systemUptime: 99.9,
    costEfficiency: 127,
    aiAccuracy: 96.2
  });

  const [activities, setActivities] = useState([
    { icon: '✅', bg: 'var(--healthcare-success)', title: 'Patient assessment completed', patient: 'Maria Rodriguez', time: '2 minutes ago' },
    { icon: '⚠️', bg: 'var(--healthcare-warning)', title: 'Fall risk alert', patient: 'James Wilson (High Risk)', time: '5 minutes ago' },
    { icon: '🤖', bg: 'var(--healthcare-primary)', title: 'AI prediction: Medication adherence improvement needed', patient: '', time: '8 minutes ago' },
    { icon: '📞', bg: 'var(--healthcare-secondary)', title: 'Telehealth session started', patient: 'Eleanor Chen', time: '12 minutes ago' },
    { icon: '💊', bg: 'var(--healthcare-accent)', title: 'Medication reminder sent', patient: 'Robert Johnson', time: '15 minutes ago' }
  ]);

  const [awsServices] = useState([
    { name: 'AWS HealthLake', status: 'operational', metric: '99.9% uptime' },
    { name: 'Amazon Bedrock', status: 'operational', metric: '156 insights/day' },
    { name: 'Amazon SageMaker', status: 'operational', metric: '96.2% accuracy' },
    { name: 'AWS IoT Core', status: 'warning', metric: 'High load' },
    { name: 'Amazon Connect', status: 'operational', metric: '2.3min avg response' },
    { name: 'AWS Lambda', status: 'operational', metric: '1.2ms latency' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Update counters
      setCounters(prev => ({
        ...prev,
        activePatients: prev.activePatients + Math.floor(Math.random() * 5) - 2,
        dailyVisits: prev.dailyVisits + Math.floor(Math.random() * 3),
        aiPredictions: prev.aiPredictions + Math.floor(Math.random() * 4),
        medicationAlerts: prev.medicationAlerts + Math.floor(Math.random() * 2),
        fallPrevention: prev.fallPrevention + Math.floor(Math.random() * 2),
        telehealth: prev.telehealth + Math.floor(Math.random() * 3)
      }));

      // Update metrics
      setMetrics(prev => ({
        ...prev,
        patientSatisfaction: Math.max(90, Math.min(100, prev.patientSatisfaction + (Math.random() - 0.5) * 0.5)),
        careQuality: Math.max(4.0, Math.min(5.0, prev.careQuality + (Math.random() - 0.5) * 0.1)),
        responseTime: Math.max(1.5, Math.min(5.0, prev.responseTime + (Math.random() - 0.5) * 0.2)),
        systemUptime: Math.max(99.5, Math.min(100, prev.systemUptime + (Math.random() - 0.5) * 0.1)),
        costEfficiency: Math.max(100, Math.min(150, prev.costEfficiency + (Math.random() - 0.5) * 5)),
        aiAccuracy: Math.max(95, Math.min(99, prev.aiAccuracy + (Math.random() - 0.5) * 0.3))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const activityInterval = setInterval(() => {
      const newActivities = [
        { icon: '🏥', bg: 'var(--healthcare-primary)', title: 'New patient enrolled in PACE program', patient: 'Sarah Johnson', time: 'Just now' },
        { icon: '🔔', bg: 'var(--healthcare-warning)', title: 'Vital signs anomaly detected', patient: 'Michael Brown', time: 'Just now' },
        { icon: '💡', bg: 'var(--healthcare-secondary)', title: 'AI insight: Care plan optimization suggested', patient: '', time: 'Just now' },
        { icon: '📱', bg: 'var(--healthcare-accent)', title: 'IoT device connected', patient: 'Device ID: IOT-4567', time: 'Just now' },
        { icon: '🎯', bg: 'var(--healthcare-success)', title: 'Quality milestone achieved', patient: '95% satisfaction rate', time: 'Just now' }
      ];

      const randomActivity = newActivities[Math.floor(Math.random() * newActivities.length)];
      setActivities(prev => [randomActivity, ...prev.slice(0, 9)]);
    }, 120000);

    return () => clearInterval(activityInterval);
  }, []);

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const getServiceStatusClass = (status) => {
    switch(status) {
      case 'operational': return 'service-operational';
      case 'warning': return 'service-warning';
      case 'critical': return 'service-critical';
      default: return 'service-operational';
    }
  };

  return (
    <div className="metrics-container">
      {/* Demo Badge */}
      <div className="demo-badge">
        🎓 Codveda Level 3: Healthcare Metrics & Performance Optimization
      </div>

      {/* Header */}
      <div className="metrics-header">
        <h1>🏥 Healthcare Metrics & Performance Dashboard</h1>
        <p>Real-time monitoring of PACE programs, patient outcomes, and AWS cloud performance for optimal healthcare delivery</p>
      </div>

      {/* Key Performance Metrics */}
      <div className="metrics-dashboard">
        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-title">Patient Satisfaction</div>
            <div className="metric-icon" style={{background: 'var(--healthcare-success)'}}>😊</div>
          </div>
          <div className="metric-value">{metrics.patientSatisfaction.toFixed(1)}%</div>
          <div className="metric-change positive">
            ↗ +2.3% from last month
          </div>
          <div className="performance-bar">
            <div className="performance-fill" style={{width: `${metrics.patientSatisfaction}%`}}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-title">Care Quality Score</div>
            <div className="metric-icon" style={{background: 'var(--healthcare-primary)'}}>⭐</div>
          </div>
          <div className="metric-value">{metrics.careQuality.toFixed(1)}/5.0</div>
          <div className="metric-change positive">
            ↗ +0.2 improvement
          </div>
          <div className="performance-bar">
            <div className="performance-fill" style={{width: `${(metrics.careQuality/5)*100}%`}}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-title">Response Time</div>
            <div className="metric-icon" style={{background: 'var(--healthcare-accent)'}}>⚡</div>
          </div>
          <div className="metric-value">{metrics.responseTime.toFixed(1)}min</div>
          <div className="metric-change positive">
            ↗ 15% faster response
          </div>
          <div className="performance-bar">
            <div className="performance-fill" style={{width: `${Math.max(0, 100 - (metrics.responseTime/5)*100)}%`}}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-title">System Uptime</div>
            <div className="metric-icon" style={{background: 'var(--healthcare-success)'}}>🔧</div>
          </div>
          <div className="metric-value">{metrics.systemUptime.toFixed(1)}%</div>
          <div className="metric-change positive">
            ↗ 99.9% availability
          </div>
          <div className="performance-bar">
            <div className="performance-fill" style={{width: `${metrics.systemUptime}%`}}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-title">Cost Efficiency</div>
            <div className="metric-icon" style={{background: 'var(--healthcare-secondary)'}}>💰</div>
          </div>
          <div className="metric-value">${Math.round(metrics.costEfficiency)}/pt</div>
          <div className="metric-change positive">
            ↗ 8% cost reduction
          </div>
          <div className="performance-bar">
            <div className="performance-fill" style={{width: `${Math.max(0, 100 - ((metrics.costEfficiency-100)/50)*100)}%`}}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-title">AI Accuracy</div>
            <div className="metric-icon" style={{background: 'var(--healthcare-primary)'}}>🤖</div>
          </div>
          <div className="metric-value">{metrics.aiAccuracy.toFixed(1)}%</div>
          <div className="metric-change positive">
            ↗ +1.8% improvement
          </div>
          <div className="performance-bar">
            <div className="performance-fill" style={{width: `${metrics.aiAccuracy}%`}}></div>
          </div>
        </div>
      </div>

      {/* Real-time Counters */}
      <div className="counters-section">
        <h2 className="chart-title">📊 Live Healthcare Metrics</h2>
        <div className="counters-grid">
          <div className="counter-item">
            <div className="counter-number">{formatNumber(counters.activePatients)}</div>
            <div className="counter-label">Active Patients</div>
          </div>
          <div className="counter-item">
            <div className="counter-number">{counters.dailyVisits}</div>
            <div className="counter-label">Daily Visits</div>
          </div>
          <div className="counter-item">
            <div className="counter-number">{counters.aiPredictions}</div>
            <div className="counter-label">AI Predictions Today</div>
          </div>
          <div className="counter-item">
            <div className="counter-number">{counters.medicationAlerts}</div>
            <div className="counter-label">Medication Alerts</div>
          </div>
          <div className="counter-item">
            <div className="counter-number">{counters.fallPrevention}</div>
            <div className="counter-label">Fall Prevention Alerts</div>
          </div>
          <div className="counter-item">
            <div className="counter-number">{counters.telehealth}</div>
            <div className="counter-label">Telehealth Sessions</div>
          </div>
        </div>
      </div>

      {/* Performance Charts */}
      <div className="charts-section">
        <div className="chart-container">
          <h3 className="chart-title">📈 Patient Outcome Trends</h3>
          <div className="chart-placeholder">
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📊</div>
              <div>Real-time patient outcome analytics</div>
              <div style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>Powered by Amazon SageMaker & AWS HealthLake</div>
            </div>
          </div>
        </div>

        <div className="chart-container">
          <h3 className="chart-title">🎯 Care Quality Metrics</h3>
          <div className="chart-placeholder">
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '2.5rem', marginBottom: '1rem'}}>🏆</div>
              <div>Quality indicators dashboard</div>
              <div style={{fontSize: '0.9rem', marginTop: '0.5rem'}}>AI-powered quality assessment</div>
            </div>
          </div>
        </div>
      </div>

      {/* AWS Services Status */}
      <div className="aws-status">
        <h3 className="chart-title">☁️ AWS Healthcare Services Status</h3>
        <div className="services-grid">
          {awsServices.map((service, index) => (
            <div key={index} className="service-status">
              <div className={`service-indicator ${getServiceStatusClass(service.status)}`}></div>
              <div className="service-name">{service.name}</div>
              <div className="service-metric">{service.metric}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Activity Feed */}
      <div className="activity-feed">
        <h3 className="chart-title">🔔 Live Healthcare Activity</h3>
        <div className="activity-list">
          {activities.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className="activity-icon" style={{background: activity.bg}}>
                {activity.icon}
              </div>
              <div className="activity-content">
                <div className="activity-title">
                  {activity.title}{activity.patient ? ` - ${activity.patient}` : ''}
                </div>
                <div className="activity-time">{activity.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Codveda Skills Showcase */}
      <section className="skills-showcase">
        <h2 className="section-title">🎓 Codveda Level 3 Skills: Performance Optimization & Real-time Data</h2>
        <div className="skills-grid">
          <div className="skill-card">
            <h3>⚡ Performance Optimization</h3>
            <p>Efficient state management, memoization, and optimized re-rendering for real-time dashboards</p>
          </div>
          <div className="skill-card">
            <h3>📊 Data Visualization</h3>
            <p>Dynamic charts, progress bars, and live counters with smooth animations</p>
          </div>
          <div className="skill-card">
            <h3>🔄 Real-time Updates</h3>
            <p>WebSocket simulation, interval management, and live data streaming</p>
          </div>
          <div className="skill-card">
            <h3>📱 Responsive Analytics</h3>
            <p>Mobile-optimized dashboards with touch-friendly interfaces for healthcare professionals</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthcareMetrics;