
export const getInitials = (name: string): string => {
  if (!name) return '?';
  
  const names = name.split(' ');
  if (names.length >= 2) {
    return `${names[0][0]}${names[1][0]}`;
  }
  return names[0][0] || '?';
};

export const getBusinessAreaLabel = (area: string): string => {
  const areas: Record<string, string> = {
    'consulting': 'Conseil',
    'marketing': 'Marketing',
    'technology': 'Technologie',
    'finance': 'Finance',
    'health': 'Santé',
    'retail': 'Commerce',
    'manufacturing': 'Industrie',
    'education': 'Éducation',
    'other': 'Autre'
  };
  
  return areas[area] || area;
};
