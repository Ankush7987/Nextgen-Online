const STORAGE_KEY = 'nextgen_project_leads';

export function getStoredProjectLeads() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.warn('Unable to read stored project leads:', error);
    return [];
  }
}

export function saveProjectLeadLocally(lead) {
  const leads = getStoredProjectLeads();
  const updated = [lead, ...leads].slice(0, 50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return lead;
}

export function createLeadId() {
  const date = new Date();
  const stamp = date.toISOString().slice(0, 10).replaceAll('-', '');
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `NGO-${stamp}-${random}`;
}

export async function submitProjectLead(payload) {
  const lead = {
    ...payload,
    leadId: createLeadId(),
    status: 'New Lead',
    source: payload.source || 'Start Project Page',
    createdAt: new Date().toISOString(),
  };

  const apiBase = import.meta.env.VITE_API_URL?.replace(/\/$/, '');

  if (apiBase) {
    try {
      const response = await fetch(`${apiBase}/api/project-leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      const savedLead = data?.lead || lead;

      saveProjectLeadLocally(savedLead);

      return {
        lead: savedLead,
        savedTo: 'database',
      };
    } catch (error) {
      console.warn('API submit failed. Saving lead locally instead:', error);

      saveProjectLeadLocally(lead);

      return {
        lead,
        savedTo: 'local',
      };
    }
  }

  saveProjectLeadLocally(lead);

  return {
    lead,
    savedTo: 'local',
  };
}