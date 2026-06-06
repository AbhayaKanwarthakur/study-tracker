// API client for communicating with the Express backend

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
}

// Subjects API
export const subjectsAPI = {
  getAll: () => apiCall('/subjects'),
  getById: (id) => apiCall(`/subjects/${id}`),
  getTopics: (subjectId) => apiCall(`/subjects/${subjectId}/topics`),
  create: (subject) => apiCall('/subjects', { method: 'POST', body: JSON.stringify(subject) }),
  update: (id, data) => apiCall(`/subjects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => apiCall(`/subjects/${id}`, { method: 'DELETE' }),
  initSubjects: (data) => apiCall('/init-subjects', { method: 'POST', body: JSON.stringify(data) }),
};

// Topics API
export const topicsAPI = {
  update: (id, data) => apiCall(`/topics/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
};

// Study Sessions API
export const sessionsAPI = {
  getAll: () => apiCall('/sessions'),
  create: (session) => apiCall('/sessions', { method: 'POST', body: JSON.stringify(session) }),
  delete: (id) => apiCall(`/sessions/${id}`, { method: 'DELETE' }),
};

// Revisions API
export const revisionsAPI = {
  getAll: () => apiCall('/revisions'),
  create: (revision) => apiCall('/revisions', { method: 'POST', body: JSON.stringify(revision) }),
  update: (id, data) => apiCall(`/revisions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => apiCall(`/revisions/${id}`, { method: 'DELETE' }),
};

// Problems API
export const problemsAPI = {
  getAll: () => apiCall('/problems'),
  create: (problem) => apiCall('/problems', { method: 'POST', body: JSON.stringify(problem) }),
  delete: (id) => apiCall(`/problems/${id}`, { method: 'DELETE' }),
};

// Labs API
export const labsAPI = {
  getAll: () => apiCall('/labs'),
  create: (lab) => apiCall('/labs', { method: 'POST', body: JSON.stringify(lab) }),
  update: (id, data) => apiCall(`/labs/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => apiCall(`/labs/${id}`, { method: 'DELETE' }),
};

// SGPA API
export const sgpaAPI = {
  getAll: () => apiCall('/sgpa'),
  create: (entry) => apiCall('/sgpa', { method: 'POST', body: JSON.stringify(entry) }),
  delete: (id) => apiCall(`/sgpa/${id}`, { method: 'DELETE' }),
  calculateCurrent: () => apiCall('/sgpa/calculate/current'),
};

// Goals API
export const goalsAPI = {
  getAll: () => apiCall('/goals'),
  getByDate: (date) => apiCall(`/goals/${date}`),
  create: (goal) => apiCall('/goals', { method: 'POST', body: JSON.stringify(goal) }),
  update: (id, data) => apiCall(`/goals/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => apiCall(`/goals/${id}`, { method: 'DELETE' }),
};

// App State API
export const stateAPI = {
  get: () => apiCall('/state'),
  update: (state) => apiCall('/state', { method: 'PUT', body: JSON.stringify(state) }),
};

// Migration API
export const migrationAPI = {
  migrateData: (data) => apiCall('/migrate', { method: 'POST', body: JSON.stringify(data) }),
  exportData: () => apiCall('/export'),
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await fetch(`${API_URL}/health`);
    return response.ok;
  } catch {
    return false;
  }
};
