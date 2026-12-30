/** Home page sections, in order. Only the ones marked `main` appear in the header. */
export const sections = [
  { id: 'projects', label: 'Projects', main: true },
  { id: 'experience', label: 'Experience', main: true },
  { id: 'education', label: 'Education', main: true },
  { id: 'skills', label: 'Skills', main: false },
  { id: 'about', label: 'About', main: true },
  { id: 'terminal', label: 'Terminal', main: false },
  { id: 'contact', label: 'Contact', main: false },
] as const
