import directory from '../data/hospitals.json' with { type: 'json' };

// Replace this local adapter with a hospital API adapter when an integration exists.
export const getDepartments = () => directory.departments;
export const getHospital = () => directory.hospital;
export function findDepartmentIntent(text, departments = getDepartments()) {
  const value = text.toLocaleLowerCase();
  const emergencyTerms = ['chest pain', 'can’t breathe', "can't breathe", 'cannot breathe', 'difficulty breathing', 'severe bleeding', 'unconscious', 'fainting', 'ఛాతి నొప్పి', 'శ్వాస తీసుకోలేను', 'सांस नहीं', 'सीने में दर्द', 'बेहोश'];
  const emergency = departments.find(dept => dept.id === 'emergency');
  if (emergency && emergencyTerms.some(term => value.includes(term))) return emergency;
  const matches = departments.filter(dept => dept.keys.some(key => value.includes(key.toLocaleLowerCase())));
  return matches.length === 1 ? matches[0] : null;
}
