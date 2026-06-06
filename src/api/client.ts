// API client for communicating with the Express backend

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function for API calls
async function apiCall(endpoint: string, options: RequestInit = {}): Promise<unknown> {
  const url = `${API_URL}${endpoint}`;
  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    },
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
  getById: (id: string) => apiCall(`/subjects/${id}`),
  getTopics: (subjectId: string) => apiCall(`/subjects/${subjectId}/topics`),
  create: (subject: unknown) => apiCall('/subjects', { method: 'POST', body: JSON.stringify(subject) }),
  update: (id: string, data: unknown) => apiCall(`/subjects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiCall(`/subjects/${id}`, { method: 'DELETE' }),
  initSubjects: (data: unknown) => apiCall('/init-subjects', { method: 'POST', body: JSON.stringify(data) }),
};

// Topics API
export const topicsAPI = {
  update: (id: string, data: unknown) => apiCall(`/topics/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
};

// Study Sessions API
export const sessionsAPI = {
  getAll: () => apiCall('/sessions'),
  create: (session: unknown) => apiCall('/sessions', { method: 'POST', body: JSON.stringify(session) }),
  delete: (id: string) => apiCall(`/sessions/${id}`, { method: 'DELETE' }),
};

// Revisions API
export const revisionsAPI = {
  getAll: () => apiCall('/revisions'),
  create: (revision: unknown) => apiCall('/revisions', { method: 'POST', body: JSON.stringify(revision) }),
  update: (id: string, data: unknown) => apiCall(`/revisions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiCall(`/revisions/${id}`, { method: 'DELETE' }),
};

// Problems API
export const problemsAPI = {
  getAll: () => apiCall('/problems'),
  create: (problem: unknown) => apiCall('/problems', { method: 'POST', body: JSON.stringify(problem) }),
  delete: (id: string) => apiCall(`/problems/${id}`, { method: 'DELETE' }),
};

// Labs API
export const labsAPI = {
  getAll: () => apiCall('/labs'),
  create: (lab: unknown) => apiCall('/labs', { method: 'POST', body: JSON.stringify(lab) }),
  update: (id: string, data: unknown) => apiCall(`/labs/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiCall(`/labs/${id}`, { method: 'DELETE' }),
};

// SGPA API
export const sgpaAPI = {
  getAll: () => apiCall('/sgpa'),
  create: (entry: unknown) => apiCall('/sgpa', { method: 'POST', body: JSON.stringify(entry) }),
  delete: (id: string) => apiCall(`/sgpa/${id}`, { method: 'DELETE' }),
  calculateCurrent: () => apiCall('/sgpa/calculate/current'),
};

// Goals API
export const goalsAPI = {
  getAll: () => apiCall('/goals'),
  getByDate: (date: string) => apiCall(`/goals/${date}`),
  create: (goal: unknown) => apiCall('/goals', { method: 'POST', body: JSON.stringify(goal) }),
  update: (id: string, data: unknown) => apiCall(`/goals/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: string) => apiCall(`/goals/${id}`, { method: 'DELETE' }),
};

// App State API
export const stateAPI = {
  get: () => apiCall('/state'),
  update: (state: unknown) => apiCall('/state', { method: 'PUT', body: JSON.stringify(state) }),
};

// Migration API
export const migrationAPI = {
  migrateData: (data: unknown) => apiCall('/migrate', { method: 'POST', body: JSON.stringify(data) }),
  exportData: () => apiCall('/export'),
};

// Health check
export const healthCheck = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_URL}/health`);
    return response.ok;
  } catch {
    return false;
  }
};
