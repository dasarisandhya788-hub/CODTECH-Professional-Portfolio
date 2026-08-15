import React, { useState } from 'react';

const PortfolioBuilder = ({ portfolioData, setPortfolioData, onReset, onClear }) => {
  const [activeTab, setActiveTab] = useState('personal');
  
  // Validation State
  const [validationErrors, setValidationErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  // Personal Info Form Handler
  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPortfolioData(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        [name]: value
      }
    }));
    // Clear validation error when typing
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  // Skill states and handlers
  const [newSkill, setNewSkill] = useState({ name: '', category: 'Frontend' });
  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.name.trim()) {
      setValidationErrors(prev => ({ ...prev, skillName: 'Skill name is required' }));
      return;
    }
    const skillItem = {
      id: 's_' + Date.now(),
      name: newSkill.name.trim(),
      category: newSkill.category
    };
    setPortfolioData(prev => ({
      ...prev,
      skills: [...prev.skills, skillItem]
    }));
    setNewSkill({ name: '', category: 'Frontend' });
    setValidationErrors(prev => ({ ...prev, skillName: null }));
    showSuccessToast('Skill added successfully!');
  };

  const handleDeleteSkill = (id) => {
    setPortfolioData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.id !== id)
    }));
    showSuccessToast('Skill deleted.');
  };

  // Education state and handlers
  const [educationForm, setEducationForm] = useState({
    id: '',
    institution: '',
    degree: '',
    startDate: '',
    endDate: '',
    description: ''
  });
  const [isEditingEdu, setIsEditingEdu] = useState(false);

  const handleEduChange = (e) => {
    const { name, value } = e.target;
    setEducationForm(prev => ({ ...prev, [name]: value }));
    if (validationErrors[`edu_${name}`]) {
      setValidationErrors(prev => ({ ...prev, [`edu_${name}`]: null }));
    }
  };

  const handleSaveEducation = (e) => {
    e.preventDefault();
    const errors = {};
    if (!educationForm.institution.trim()) errors.edu_institution = 'Institution is required';
    if (!educationForm.degree.trim()) errors.edu_degree = 'Degree is required';
    if (!educationForm.startDate.trim()) errors.edu_startDate = 'Start date/year is required';
    
    if (Object.keys(errors).length > 0) {
      setValidationErrors(prev => ({ ...prev, ...errors }));
      return;
    }

    if (isEditingEdu) {
      setPortfolioData(prev => ({
        ...prev,
        education: prev.education.map(edu => edu.id === educationForm.id ? educationForm : edu)
      }));
      setIsEditingEdu(false);
      showSuccessToast('Education entry updated!');
    } else {
      const newEdu = {
        ...educationForm,
        id: 'edu_' + Date.now()
      };
      setPortfolioData(prev => ({
        ...prev,
        education: [...prev.education, newEdu]
      }));
      showSuccessToast('Education entry added!');
    }

    setEducationForm({ id: '', institution: '', degree: '', startDate: '', endDate: '', description: '' });
  };

  const handleEditEdu = (edu) => {
    setEducationForm(edu);
    setIsEditingEdu(true);
    // Scroll to subform top if mobile
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  const handleDeleteEdu = (id) => {
    setPortfolioData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
    showSuccessToast('Education entry removed.');
  };

  // Project state and handlers
  const [projectForm, setProjectForm] = useState({
    id: '',
    title: '',
    description: '',
    tagsString: '',
    demoLink: '',
    codeLink: ''
  });
  const [isEditingProj, setIsEditingProj] = useState(false);

  const handleProjChange = (e) => {
    const { name, value } = e.target;
    setProjectForm(prev => ({ ...prev, [name]: value }));
    if (validationErrors[`proj_${name}`]) {
      setValidationErrors(prev => ({ ...prev, [`proj_${name}`]: null }));
    }
  };

  const handleSaveProject = (e) => {
    e.preventDefault();
    const errors = {};
    if (!projectForm.title.trim()) errors.proj_title = 'Project title is required';
    if (!projectForm.description.trim()) errors.proj_description = 'Description is required';

    if (Object.keys(errors).length > 0) {
      setValidationErrors(prev => ({ ...prev, ...errors }));
      return;
    }

    // Split tags by comma
    const tags = projectForm.tagsString
      ? projectForm.tagsString.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
      : [];

    const projectDataToSave = {
      id: projectForm.id || 'proj_' + Date.now(),
      title: projectForm.title.trim(),
      description: projectForm.description.trim(),
      tags: tags,
      demoLink: projectForm.demoLink.trim() || '#',
      codeLink: projectForm.codeLink.trim() || '#'
    };

    if (isEditingProj) {
      setPortfolioData(prev => ({
        ...prev,
        projects: prev.projects.map(p => p.id === projectForm.id ? projectDataToSave : p)
      }));
      setIsEditingProj(false);
      showSuccessToast('Project updated successfully!');
    } else {
      setPortfolioData(prev => ({
        ...prev,
        projects: [...prev.projects, projectDataToSave]
      }));
      showSuccessToast('Project added successfully!');
    }

    setProjectForm({ id: '', title: '', description: '', tagsString: '', demoLink: '', codeLink: '' });
  };

  const handleEditProj = (p) => {
    setProjectForm({
      ...p,
      tagsString: p.tags ? p.tags.join(', ') : ''
    });
    setIsEditingProj(true);
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  const handleDeleteProj = (id) => {
    setPortfolioData(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id)
    }));
    showSuccessToast('Project removed.');
  };

  // Certification state and handlers
  const [certForm, setCertForm] = useState({
    id: '',
    name: '',
    authority: '',
    date: '',
    credentialUrl: ''
  });
  const [isEditingCert, setIsEditingCert] = useState(false);

  const handleCertChange = (e) => {
    const { name, value } = e.target;
    setCertForm(prev => ({ ...prev, [name]: value }));
    if (validationErrors[`cert_${name}`]) {
      setValidationErrors(prev => ({ ...prev, [`cert_${name}`]: null }));
    }
  };

  const handleSaveCert = (e) => {
    e.preventDefault();
    const errors = {};
    if (!certForm.name.trim()) errors.cert_name = 'Certification name is required';
    if (!certForm.authority.trim()) errors.cert_authority = 'Issuing authority is required';

    if (Object.keys(errors).length > 0) {
      setValidationErrors(prev => ({ ...prev, ...errors }));
      return;
    }

    const certDataToSave = {
      ...certForm,
      id: certForm.id || 'cert_' + Date.now(),
      credentialUrl: certForm.credentialUrl.trim() || '#'
    };

    if (isEditingCert) {
      setPortfolioData(prev => ({
        ...prev,
        certifications: prev.certifications.map(c => c.id === certForm.id ? certDataToSave : c)
      }));
      setIsEditingCert(false);
      showSuccessToast('Certification updated!');
    } else {
      setPortfolioData(prev => ({
        ...prev,
        certifications: [...prev.certifications, certDataToSave]
      }));
      showSuccessToast('Certification added!');
    }

    setCertForm({ id: '', name: '', authority: '', date: '', credentialUrl: '' });
  };

  const handleEditCert = (c) => {
    setCertForm(c);
    setIsEditingCert(true);
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  const handleDeleteCert = (id) => {
    setPortfolioData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(c => c.id !== id)
    }));
    showSuccessToast('Certification removed.');
  };

  // Success messages helper
  const showSuccessToast = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="container section-padding fade-in">
      {/* Toast Notification */}
      {successMessage && (
        <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 1100 }}>
          <div className="toast show align-items-center text-white bg-success border-0 shadow-lg" role="alert" aria-live="assertive" aria-atomic="true">
            <div className="d-flex">
              <div className="toast-body">
                <i className="bi bi-check-circle-fill me-2"></i> {successMessage}
              </div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => setSuccessMessage('')}></button>
            </div>
          </div>
        </div>
      )}

      <div className="row mb-4 align-items-center">
        <div className="col-md-6 text-center text-md-start">
          <h2 className="fw-bold mb-1">Portfolio Dashboard</h2>
          <p className="text-secondary mb-0">Create, edit, and organize your professional developer profile details.</p>
        </div>
        <div className="col-md-6 mt-3 mt-md-0 text-center text-md-end">
          <button className="btn btn-outline-danger btn-sm me-2 rounded-pill" onClick={onClear}>
            <i className="bi bi-trash-fill me-1"></i> Clear All Data
          </button>
          <button className="btn btn-outline-primary btn-sm rounded-pill" onClick={onReset}>
            <i className="bi bi-arrow-counterclockwise me-1"></i> Reset Sample Data
          </button>
        </div>
      </div>

      <div className="row g-4">
        {/* Navigation Sidebar */}
        <div className="col-lg-3">
          <div className="card glass-panel builder-sidebar p-3 shadow-sm border border-secondary-subtle">
            <div 
              className={`builder-nav-item ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => setActiveTab('personal')}
            >
              <i className="bi bi-person-fill fs-5"></i> Personal Information
            </div>
            <div 
              className={`builder-nav-item ${activeTab === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveTab('skills')}
            >
              <i className="bi bi-award-fill fs-5"></i> Skills
            </div>
            <div 
              className={`builder-nav-item ${activeTab === 'projects' ? 'active' : ''}`}
              onClick={() => setActiveTab('projects')}
            >
              <i className="bi bi-code-square fs-5"></i> Projects
            </div>
            <div 
              className={`builder-nav-item ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              <i className="bi bi-book-fill fs-5"></i> Education
            </div>
            <div 
              className={`builder-nav-item ${activeTab === 'certifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('certifications')}
            >
              <i className="bi bi-patch-check-fill fs-5"></i> Certifications
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="col-lg-9">
          <div className="card glass-panel p-4 shadow-sm border border-secondary-subtle">
            
            {/* 1. PERSONAL INFORMATION TAB */}
            {activeTab === 'personal' && (
              <div>
                <h3 className="fw-bold mb-4"><i className="bi bi-person-fill text-indigo me-2"></i> Personal Details</h3>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label-custom">Full Name</label>
                    <input 
                      type="text" 
                      className={`form-control form-control-custom ${validationErrors.fullName ? 'is-invalid' : ''}`}
                      placeholder="e.g. Dasari Sandhya" 
                      name="fullName"
                      value={portfolioData.personal.fullName || ''}
                      onChange={handlePersonalChange}
                    />
                    {validationErrors.fullName && <div className="invalid-feedback">{validationErrors.fullName}</div>}
                  </div>
                  
                  <div className="col-md-6">
                    <label className="form-label-custom">Professional Title</label>
                    <input 
                      type="text" 
                      className="form-control form-control-custom"
                      placeholder="e.g. Full Stack Developer" 
                      name="title"
                      value={portfolioData.personal.title || ''}
                      onChange={handlePersonalChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label-custom">Profile Summary / Bio</label>
                    <textarea 
                      rows="4"
                      className="form-control form-control-custom"
                      placeholder="Briefly introduce yourself, your experience, and what values you bring to the table." 
                      name="bio"
                      value={portfolioData.personal.bio || ''}
                      onChange={handlePersonalChange}
                    ></textarea>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Email Address</label>
                    <input 
                      type="email" 
                      className="form-control form-control-custom"
                      placeholder="e.g. sandhya@example.com" 
                      name="email"
                      value={portfolioData.personal.email || ''}
                      onChange={handlePersonalChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Phone Number</label>
                    <input 
                      type="text" 
                      className="form-control form-control-custom"
                      placeholder="e.g. +91 98765 43210" 
                      name="phone"
                      value={portfolioData.personal.phone || ''}
                      onChange={handlePersonalChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Location</label>
                    <input 
                      type="text" 
                      className="form-control form-control-custom"
                      placeholder="e.g. Hyderabad, India" 
                      name="location"
                      value={portfolioData.personal.location || ''}
                      onChange={handlePersonalChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Profile Image URL</label>
                    <input 
                      type="url" 
                      className="form-control form-control-custom"
                      placeholder="e.g. https://images.unsplash.com/..." 
                      name="profileImage"
                      value={portfolioData.personal.profileImage || ''}
                      onChange={handlePersonalChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">GitHub URL</label>
                    <input 
                      type="url" 
                      className="form-control form-control-custom"
                      placeholder="e.g. https://github.com/sandhya" 
                      name="githubUrl"
                      value={portfolioData.personal.githubUrl || ''}
                      onChange={handlePersonalChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">LinkedIn URL</label>
                    <input 
                      type="url" 
                      className="form-control form-control-custom"
                      placeholder="e.g. https://linkedin.com/in/sandhya" 
                      name="linkedinUrl"
                      value={portfolioData.personal.linkedinUrl || ''}
                      onChange={handlePersonalChange}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 2. SKILLS TAB */}
            {activeTab === 'skills' && (
              <div>
                <h3 className="fw-bold mb-4"><i className="bi bi-award-fill text-indigo me-2"></i> Core Skills</h3>
                
                {/* Form to Add Skill */}
                <form onSubmit={handleAddSkill} className="row g-3 align-items-end mb-4 border-bottom pb-4 border-secondary-subtle">
                  <div className="col-md-6">
                    <label className="form-label-custom">Skill Name</label>
                    <input 
                      type="text"
                      className={`form-control form-control-custom ${validationErrors.skillName ? 'is-invalid' : ''}`}
                      placeholder="e.g. React.js, Express, UI Design"
                      value={newSkill.name}
                      onChange={(e) => {
                        setNewSkill({ ...newSkill, name: e.target.value });
                        if (validationErrors.skillName) setValidationErrors(prev => ({ ...prev, skillName: null }));
                      }}
                    />
                    {validationErrors.skillName && <div className="invalid-feedback">{validationErrors.skillName}</div>}
                  </div>

                  <div className="col-md-4">
                    <label className="form-label-custom">Category</label>
                    <select 
                      className="form-select form-control-custom"
                      value={newSkill.category}
                      onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                    >
                      <option value="Frontend">Frontend Development</option>
                      <option value="Backend">Backend Development</option>
                      <option value="Database">Database Management</option>
                      <option value="Tools">Developer Tools</option>
                      <option value="Soft Skills">Soft Skills</option>
                      <option value="Other">Other Skills</option>
                    </select>
                  </div>

                  <div className="col-md-2">
                    <button type="submit" className="btn btn-primary-custom w-100 py-2">
                      <i className="bi bi-plus-lg"></i> Add
                    </button>
                  </div>
                </form>

                {/* List Existing Skills */}
                <h5 className="fw-bold mb-3">Manage Current Skills</h5>
                {portfolioData.skills.length === 0 ? (
                  <div className="text-center py-4 bg-body-tertiary rounded-3 border border-secondary-subtle">
                    <i className="bi bi-award fs-1 text-muted d-block mb-2"></i>
                    <p className="text-secondary mb-0">No skills added yet. Add some above to showcase!</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table align-middle text-primary">
                      <thead>
                        <tr>
                          <th>Skill Name</th>
                          <th>Category</th>
                          <th className="text-end">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {portfolioData.skills.map((skill) => (
                          <tr key={skill.id}>
                            <td className="fw-semibold">{skill.name}</td>
                            <td><span className="badge bg-secondary-subtle text-secondary">{skill.category}</span></td>
                            <td className="text-end">
                              <button 
                                className="btn btn-sm btn-outline-danger border-0"
                                onClick={() => handleDeleteSkill(skill.id)}
                                title="Delete Skill"
                              >
                                <i className="bi bi-trash3-fill"></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* 3. PROJECTS TAB */}
            {activeTab === 'projects' && (
              <div>
                <h3 className="fw-bold mb-4"><i className="bi bi-code-square text-indigo me-2"></i> Projects</h3>
                
                {/* Save/Add Form */}
                <form onSubmit={handleSaveProject} className="row g-3 mb-4 border-bottom pb-4 border-secondary-subtle">
                  <h5 className="fw-bold mb-2">{isEditingProj ? '✏️ Edit Project' : '➕ Add New Project'}</h5>
                  
                  <div className="col-md-6">
                    <label className="form-label-custom">Project Title</label>
                    <input 
                      type="text"
                      className={`form-control form-control-custom ${validationErrors.proj_title ? 'is-invalid' : ''}`}
                      placeholder="e.g. Portfolio SaaS Engine"
                      name="title"
                      value={projectForm.title}
                      onChange={handleProjChange}
                    />
                    {validationErrors.proj_title && <div className="invalid-feedback">{validationErrors.proj_title}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Technologies (Comma-separated)</label>
                    <input 
                      type="text"
                      className="form-control form-control-custom"
                      placeholder="e.g. React, Node.js, LocalStorage"
                      name="tagsString"
                      value={projectForm.tagsString}
                      onChange={handleProjChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label-custom">Description</label>
                    <textarea 
                      rows="3"
                      className={`form-control form-control-custom ${validationErrors.proj_description ? 'is-invalid' : ''}`}
                      placeholder="Explain what the project does, key features, and tools used."
                      name="description"
                      value={projectForm.description}
                      onChange={handleProjChange}
                    ></textarea>
                    {validationErrors.proj_description && <div className="invalid-feedback">{validationErrors.proj_description}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Live Demo Link</label>
                    <input 
                      type="text"
                      className="form-control form-control-custom"
                      placeholder="e.g. https://myproject-live.com"
                      name="demoLink"
                      value={projectForm.demoLink}
                      onChange={handleProjChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">GitHub Code Link</label>
                    <input 
                      type="text"
                      className="form-control form-control-custom"
                      placeholder="e.g. https://github.com/sandhya/myproject"
                      name="codeLink"
                      value={projectForm.codeLink}
                      onChange={handleProjChange}
                    />
                  </div>

                  <div className="col-12 d-flex gap-2">
                    <button type="submit" className="btn btn-primary-custom">
                      {isEditingProj ? 'Update Project' : 'Add Project'}
                    </button>
                    {isEditingProj && (
                      <button 
                        type="button" 
                        className="btn btn-secondary-custom"
                        onClick={() => {
                          setIsEditingProj(false);
                          setProjectForm({ id: '', title: '', description: '', tagsString: '', demoLink: '', codeLink: '' });
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                {/* List Existing Projects */}
                <h5 className="fw-bold mb-3">Manage Current Projects</h5>
                {portfolioData.projects.length === 0 ? (
                  <div className="text-center py-4 bg-body-tertiary rounded-3 border border-secondary-subtle">
                    <i className="bi bi-code-slash fs-1 text-muted d-block mb-2"></i>
                    <p className="text-secondary mb-0">No projects added yet. Showcase your work here!</p>
                  </div>
                ) : (
                  <div className="row g-3">
                    {portfolioData.projects.map((proj) => (
                      <div className="col-12" key={proj.id}>
                        <div className="p-3 border rounded-3 bg-body-secondary d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                          <div>
                            <h6 className="fw-bold mb-1">{proj.title}</h6>
                            <p className="small text-secondary mb-2">{proj.description}</p>
                            <div className="d-flex flex-wrap gap-1">
                              {proj.tags && proj.tags.map((tag, idx) => (
                                <span key={idx} className="badge bg-secondary text-white small">{tag}</span>
                              ))}
                            </div>
                          </div>
                          <div className="d-flex gap-2 align-self-end align-self-md-center">
                            <button 
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEditProj(proj)}
                            >
                              <i className="bi bi-pencil-fill me-1"></i> Edit
                            </button>
                            <button 
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDeleteProj(proj.id)}
                            >
                              <i className="bi bi-trash3-fill"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 4. EDUCATION TAB */}
            {activeTab === 'education' && (
              <div>
                <h3 className="fw-bold mb-4"><i className="bi bi-book-fill text-indigo me-2"></i> Education</h3>
                
                {/* Form to Add/Edit */}
                <form onSubmit={handleSaveEducation} className="row g-3 mb-4 border-bottom pb-4 border-secondary-subtle">
                  <h5 className="fw-bold mb-2">{isEditingEdu ? '✏️ Edit Education' : '➕ Add Education History'}</h5>
                  
                  <div className="col-md-6">
                    <label className="form-label-custom">Institution Name</label>
                    <input 
                      type="text"
                      className={`form-control form-control-custom ${validationErrors.edu_institution ? 'is-invalid' : ''}`}
                      placeholder="e.g. Jawaharlal Nehru University"
                      name="institution"
                      value={educationForm.institution}
                      onChange={handleEduChange}
                    />
                    {validationErrors.edu_institution && <div className="invalid-feedback">{validationErrors.edu_institution}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Degree / Course</label>
                    <input 
                      type="text"
                      className={`form-control form-control-custom ${validationErrors.edu_degree ? 'is-invalid' : ''}`}
                      placeholder="e.g. B.Tech Computer Science"
                      name="degree"
                      value={educationForm.degree}
                      onChange={handleEduChange}
                    />
                    {validationErrors.edu_degree && <div className="invalid-feedback">{validationErrors.edu_degree}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Start Year / Month</label>
                    <input 
                      type="text"
                      className={`form-control form-control-custom ${validationErrors.edu_startDate ? 'is-invalid' : ''}`}
                      placeholder="e.g. 2022"
                      name="startDate"
                      value={educationForm.startDate}
                      onChange={handleEduChange}
                    />
                    {validationErrors.edu_startDate && <div className="invalid-feedback">{validationErrors.edu_startDate}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">End Year / Month (or 'Present')</label>
                    <input 
                      type="text"
                      className="form-control form-control-custom"
                      placeholder="e.g. 2026 or Present"
                      name="endDate"
                      value={educationForm.endDate}
                      onChange={handleEduChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label-custom">Key Achievements / Description</label>
                    <textarea 
                      rows="3"
                      className="form-control form-control-custom"
                      placeholder="GPA details, specializations, extra activities etc."
                      name="description"
                      value={educationForm.description}
                      onChange={handleEduChange}
                    ></textarea>
                  </div>

                  <div className="col-12 d-flex gap-2">
                    <button type="submit" className="btn btn-primary-custom">
                      {isEditingEdu ? 'Update Education' : 'Add Education'}
                    </button>
                    {isEditingEdu && (
                      <button 
                        type="button" 
                        className="btn btn-secondary-custom"
                        onClick={() => {
                          setIsEditingEdu(false);
                          setEducationForm({ id: '', institution: '', degree: '', startDate: '', endDate: '', description: '' });
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                {/* List Education Entries */}
                <h5 className="fw-bold mb-3">Manage Current Education</h5>
                {portfolioData.education.length === 0 ? (
                  <div className="text-center py-4 bg-body-tertiary rounded-3 border border-secondary-subtle">
                    <i className="bi bi-journal-bookmark fs-1 text-muted d-block mb-2"></i>
                    <p className="text-secondary mb-0">No education details added yet.</p>
                  </div>
                ) : (
                  <div className="row g-3">
                    {portfolioData.education.map((edu) => (
                      <div className="col-12" key={edu.id}>
                        <div className="p-3 border rounded-3 bg-body-secondary d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                          <div>
                            <h6 className="fw-bold mb-1">{edu.degree}</h6>
                            <p className="small text-indigo mb-1 fw-semibold">{edu.institution} ({edu.startDate} - {edu.endDate || 'Present'})</p>
                            {edu.description && <p className="small text-secondary mb-0">{edu.description}</p>}
                          </div>
                          <div className="d-flex gap-2 align-self-end align-self-md-center">
                            <button 
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEditEdu(edu)}
                            >
                              <i className="bi bi-pencil-fill me-1"></i> Edit
                            </button>
                            <button 
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDeleteEdu(edu.id)}
                            >
                              <i className="bi bi-trash3-fill"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 5. CERTIFICATIONS TAB */}
            {activeTab === 'certifications' && (
              <div>
                <h3 className="fw-bold mb-4"><i className="bi bi-patch-check-fill text-indigo me-2"></i> Certifications</h3>
                
                {/* Form to Add/Edit */}
                <form onSubmit={handleSaveCert} className="row g-3 mb-4 border-bottom pb-4 border-secondary-subtle">
                  <h5 className="fw-bold mb-2">{isEditingCert ? '✏️ Edit Certification' : '➕ Add Certification'}</h5>
                  
                  <div className="col-md-6">
                    <label className="form-label-custom">Certification Name</label>
                    <input 
                      type="text"
                      className={`form-control form-control-custom ${validationErrors.cert_name ? 'is-invalid' : ''}`}
                      placeholder="e.g. AWS Certified Cloud Practitioner"
                      name="name"
                      value={certForm.name}
                      onChange={handleCertChange}
                    />
                    {validationErrors.cert_name && <div className="invalid-feedback">{validationErrors.cert_name}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Issuing Organization</label>
                    <input 
                      type="text"
                      className={`form-control form-control-custom ${validationErrors.cert_authority ? 'is-invalid' : ''}`}
                      placeholder="e.g. Amazon Web Services, Coursera"
                      name="authority"
                      value={certForm.authority}
                      onChange={handleCertChange}
                    />
                    {validationErrors.cert_authority && <div className="invalid-feedback">{validationErrors.cert_authority}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Date Issued</label>
                    <input 
                      type="text"
                      className="form-control form-control-custom"
                      placeholder="e.g. August 2026"
                      name="date"
                      value={certForm.date}
                      onChange={handleCertChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label-custom">Credential Link / Verification URL</label>
                    <input 
                      type="text"
                      className="form-control form-control-custom"
                      placeholder="e.g. https://aws.verification.com/..."
                      name="credentialUrl"
                      value={certForm.credentialUrl}
                      onChange={handleCertChange}
                    />
                  </div>

                  <div className="col-12 d-flex gap-2">
                    <button type="submit" className="btn btn-primary-custom">
                      {isEditingCert ? 'Update Certificate' : 'Add Certificate'}
                    </button>
                    {isEditingCert && (
                      <button 
                        type="button" 
                        className="btn btn-secondary-custom"
                        onClick={() => {
                          setIsEditingCert(false);
                          setCertForm({ id: '', name: '', authority: '', date: '', credentialUrl: '' });
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                {/* List Certifications */}
                <h5 className="fw-bold mb-3">Manage Current Certifications</h5>
                {portfolioData.certifications.length === 0 ? (
                  <div className="text-center py-4 bg-body-tertiary rounded-3 border border-secondary-subtle">
                    <i className="bi bi-patch-check fs-1 text-muted d-block mb-2"></i>
                    <p className="text-secondary mb-0">No certificates added yet.</p>
                  </div>
                ) : (
                  <div className="row g-3">
                    {portfolioData.certifications.map((c) => (
                      <div className="col-12" key={c.id}>
                        <div className="p-3 border rounded-3 bg-body-secondary d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                          <div>
                            <h6 className="fw-bold mb-1">{c.name}</h6>
                            <p className="small text-secondary mb-1">Issued by <strong>{c.authority}</strong> {c.date && `on ${c.date}`}</p>
                            {c.credentialUrl && c.credentialUrl !== '#' && (
                              <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="small text-primary text-decoration-underline">
                                <i className="bi bi-box-arrow-up-right me-1"></i> Verify Credentials
                              </a>
                            )}
                          </div>
                          <div className="d-flex gap-2 align-self-end align-self-md-center">
                            <button 
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEditCert(c)}
                            >
                              <i className="bi bi-pencil-fill me-1"></i> Edit
                            </button>
                            <button 
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDeleteCert(c.id)}
                            >
                              <i className="bi bi-trash3-fill"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioBuilder;
