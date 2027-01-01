// What is wrong with an answer in a form, in words. An empty text means it is fine.
export const problem = (name, value) => {
  const v = value.trim();
  if (name === 'idea') return v.length < 3 ? 'Tell us the idea in a few words.' : '';
  if (name === 'name') return v ? '' : 'Tell us your name.';
  if (name === 'email') return !v ? 'We need an email to write back to.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'That email looks unfinished. It needs an @ and a dot.';
  if (name === 'work') return v.length < 2 ? 'Tell us what you’d like to do here.' : '';
  return '';
};
export const fileProblem = (file) => {
  if (!file) return 'Add your CV as a PDF or Word file.';
  if (!/\.(pdf|docx?)$/i.test(file.name)) return 'That file isn’t a PDF or a Word document.';
  if (!file.size) return 'That file is empty.';
  return file.size > 5 * 1024 * 1024 ? 'That file is over 5 MB. Save a smaller copy and try again.' : '';
};
