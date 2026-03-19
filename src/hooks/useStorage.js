import { useState } from 'react';
const STORAGE_KEYS = { GEAR_PROFILE: 'shotflow_gear', PROJECTS: 'shotflow_projects', API_KEY: 'shotflow_api_key' };
export function useStorage() {
  const get = (key, fallback = null) => { try { const item = localStorage.getItem(key); return item ? JSON.parse(item) : fallback; } catch { return fallback; } };
  const set = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch(e) { console.warn('Storage write failed:', e); } };
  return { get, set, KEYS: STORAGE_KEYS };
}
const DEFAULT_GEAR = { camera: "Fujifilm X-T3", sensorType: "APS-C", lenses: [{ id: "lens-1", name: "Fujinon XF 16-55mm f/2.8 R LM WR", focalRange: "16-55mm", maxAperture: "f/2.8", equivalentRange: "24-84mm", bestFor: "General purpose, talking heads, medium shots, walkaround", filterSize: "77mm" },{ id: "lens-2", name: "Fujinon XF 33mm f/1.4 R LM WR", focalRange: "33mm", maxAperture: "f/1.4", equivalentRange: "50mm", bestFor: "Portraits, low light, shallow depth of field, cinematic look", filterSize: "58mm" },{ id: "lens-3", name: "Fujinon XF 70-300mm f/4-5.6 R LM OIS WR", focalRange: "70-300mm", maxAperture: "f/4-5.6", equivalentRange: "107-457mm", bestFor: "Wildlife, nature, telephoto compression, distant subjects", filterSize: "67mm" }], accessories: ["Tripod", "Moment 58mm filter kit (for 33mm lens)", "K&F Concept 67mm filters (for 70-300mm)"] };
export function useGearProfile() {
  const { get, set, KEYS } = useStorage();
  const [gear, setGear] = useState(() => get(KEYS.GEAR_PROFILE) || DEFAULT_GEAR);
  const saveGear = (g) => { setGear(g); set(KEYS.GEAR_PROFILE, g); };
  return { gear, saveGear };
}
export function useProjects() {
  const { get, set, KEYS } = useStorage();
  const [projects, setProjects] = useState(() => get(KEYS.PROJECTS, []));
  const saveProject = (project) => { const updated = [project, ...projects.filter(p => p.id !== project.id)].slice(0, 20); setProjects(updated); set(KEYS.PROJECTS, updated); return project; };
  const deleteProject = (id) => { const updated = projects.filter(p => p.id !== id); setProjects(updated); set(KEYS.PROJECTS, updated); };
  return { projects, saveProject, deleteProject };
}
export function useApiKey() {
  const { get, set, KEYS } = useStorage();
  const [apiKey, setApiKeyState] = useState(() => get(KEYS.API_KEY, ''));
  const setApiKey = (key) => { setApiKeyState(key); set(KEYS.API_KEY, key); };
  return { apiKey, setApiKey };
}
