import React, { useState } from 'react';
import './TestPlanForm.css';

const TestPlanForm = ({ onGenerate }) => {
  const [formData, setFormData] = useState({
    // RICEPOT - ROLE
    qaRole: 'QA Lead',
    experience: '10+ years',

    // RICEPOT - INPUTS
    appName: '',
    appType: 'Web Application',
    domain: '',
    requirements: '',
    acceptanceCriteria: '',

    // RICEPOT - CONTEXT
    businessObjective: '',
    techStack: '',
    authentication: '',
    deployment: '',

    // RICEPOT - EXPECTATIONS
    testPlanFormat: 'IEEE 829',
    testTypes: [],
    inScope: '',
    outOfScope: '',

    // RICEPOT - PROCESS & OUTPUT
    riskLevel: 'Medium',
    complianceRequirements: '',
  });

  const [errors, setErrors] = useState({});

  const qaRoles = ['QA Architect', 'QA Lead', 'QA Engineer', 'SDET', 'Performance QA', 'Security QA'];
  const appTypes = ['Web Application', 'Mobile App', 'API', 'Desktop Software', 'Cloud Service'];
  const testTypeOptions = [
    'Functional Testing',
    'Integration Testing',
    'API Testing',
    'UI/UX Testing',
    'Regression Testing',
    'Performance Testing',
    'Security Testing',
    'Accessibility Testing',
    'Data Validation',
    'Error Handling',
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleTestTypeChange = (e) => {
    const { value, checked } = e.target;
    let updatedTypes = formData.testTypes;
    if (checked) {
      updatedTypes = [...updatedTypes, value];
    } else {
      updatedTypes = updatedTypes.filter((type) => type !== value);
    }
    setFormData({
      ...formData,
      testTypes: updatedTypes,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.appName.trim()) {
      newErrors.appName = 'Application name is required';
    }
    if (!formData.domain.trim()) {
      newErrors.domain = 'Domain/Industry is required';
    }
    if (!formData.requirements.trim()) {
      newErrors.requirements = 'Requirements are required';
    }
    if (!formData.acceptanceCriteria.trim()) {
      newErrors.acceptanceCriteria = 'Acceptance criteria are required';
    }
    if (!formData.businessObjective.trim()) {
      newErrors.businessObjective = 'Business objective is required';
    }
    if (formData.testTypes.length === 0) {
      newErrors.testTypes = 'Select at least one test type';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onGenerate(formData);
    }
  };

  return (
    <form className="test-plan-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <h2>📋 Test Plan Generator</h2>
        <p className="form-description">
          Create professional test plans using the RICEPOT framework. Fill in the details below.
        </p>
      </div>

      {/* ROLE Section */}
      <div className="form-section">
        <h3>1️⃣ ROLE - QA Expertise</h3>

        <div className="form-group">
          <label htmlFor="qaRole">QA Role</label>
          <select name="qaRole" id="qaRole" value={formData.qaRole} onChange={handleInputChange}>
            {qaRoles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="experience">Experience Level</label>
          <select name="experience" id="experience" value={formData.experience} onChange={handleInputChange}>
            <option value="5+ years">5+ years</option>
            <option value="10+ years">10+ years</option>
            <option value="15+ years">15+ years</option>
          </select>
        </div>
      </div>

      {/* INPUTS Section */}
      <div className="form-section">
        <h3>2️⃣ INPUTS - Requirements & Context</h3>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="appName">Application Name *</label>
            <input
              type="text"
              id="appName"
              name="appName"
              placeholder="e.g., Healthcare Portal"
              value={formData.appName}
              onChange={handleInputChange}
              className={errors.appName ? 'error' : ''}
            />
            {errors.appName && <span className="error-text">{errors.appName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="appType">Application Type</label>
            <select name="appType" id="appType" value={formData.appType} onChange={handleInputChange}>
              {appTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="domain">Domain / Industry *</label>
          <input
            type="text"
            id="domain"
            name="domain"
            placeholder="e.g., Healthcare, Finance, E-commerce"
            value={formData.domain}
            onChange={handleInputChange}
            className={errors.domain ? 'error' : ''}
          />
          {errors.domain && <span className="error-text">{errors.domain}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="requirements">Functional Requirements *</label>
          <textarea
            id="requirements"
            name="requirements"
            placeholder="List all functional requirements (one per line or comma-separated)"
            value={formData.requirements}
            onChange={handleInputChange}
            rows="4"
            className={errors.requirements ? 'error' : ''}
          />
          {errors.requirements && <span className="error-text">{errors.requirements}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="acceptanceCriteria">Acceptance Criteria *</label>
          <textarea
            id="acceptanceCriteria"
            name="acceptanceCriteria"
            placeholder="Given-When-Then format for each criterion"
            value={formData.acceptanceCriteria}
            onChange={handleInputChange}
            rows="4"
            className={errors.acceptanceCriteria ? 'error' : ''}
          />
          {errors.acceptanceCriteria && <span className="error-text">{errors.acceptanceCriteria}</span>}
        </div>
      </div>

      {/* CONTEXT Section */}
      <div className="form-section">
        <h3>3️⃣ CONTEXT - Technical & Business Context</h3>

        <div className="form-group">
          <label htmlFor="businessObjective">Business Objective *</label>
          <textarea
            id="businessObjective"
            name="businessObjective"
            placeholder="What problem does this system solve?"
            value={formData.businessObjective}
            onChange={handleInputChange}
            rows="3"
            className={errors.businessObjective ? 'error' : ''}
          />
          {errors.businessObjective && <span className="error-text">{errors.businessObjective}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="techStack">Tech Stack</label>
            <input
              type="text"
              id="techStack"
              name="techStack"
              placeholder="e.g., React, Node.js, PostgreSQL"
              value={formData.techStack}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="authentication">Authentication Method</label>
            <input
              type="text"
              id="authentication"
              name="authentication"
              placeholder="e.g., OAuth2, JWT, Basic Auth"
              value={formData.authentication}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="deployment">Deployment Environment</label>
          <input
            type="text"
            id="deployment"
            name="deployment"
            placeholder="e.g., AWS ECS, Azure, On-premise"
            value={formData.deployment}
            onChange={handleInputChange}
          />
        </div>
      </div>

      {/* EXPECTATIONS Section */}
      <div className="form-section">
        <h3>4️⃣ EXPECTATIONS - Test Types & Scope</h3>

        <div className="form-group">
          <label>Test Types In Scope * {errors.testTypes && <span className="error-text">{errors.testTypes}</span>}</label>
          <div className="checkbox-group">
            {testTypeOptions.map((type) => (
              <label key={type} className="checkbox-label">
                <input
                  type="checkbox"
                  value={type}
                  checked={formData.testTypes.includes(type)}
                  onChange={handleTestTypeChange}
                />
                {type}
              </label>
            ))}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="inScope">In-Scope Items</label>
            <textarea
              id="inScope"
              name="inScope"
              placeholder="What IS being tested"
              value={formData.inScope}
              onChange={handleInputChange}
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="outOfScope">Out-of-Scope Items</label>
            <textarea
              id="outOfScope"
              name="outOfScope"
              placeholder="What IS NOT being tested"
              value={formData.outOfScope}
              onChange={handleInputChange}
              rows="3"
            />
          </div>
        </div>
      </div>

      {/* PROCESS Section */}
      <div className="form-section">
        <h3>5️⃣ PROCESS & TONE</h3>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="riskLevel">Risk Level</label>
            <select name="riskLevel" id="riskLevel" value={formData.riskLevel} onChange={handleInputChange}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="complianceRequirements">Compliance Requirements</label>
            <input
              type="text"
              id="complianceRequirements"
              name="complianceRequirements"
              placeholder="e.g., HIPAA, GDPR, PCI-DSS"
              value={formData.complianceRequirements}
              onChange={handleInputChange}
            />
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Generate Test Plan ✨
        </button>
      </div>
    </form>
  );
};

export default TestPlanForm;
