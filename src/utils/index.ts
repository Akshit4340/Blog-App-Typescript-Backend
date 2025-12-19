export const genUsername = () => {
  const usernamePrefix = 'user_';
  const randomString = Math.random().toString(36).slice(2);
  return usernamePrefix + randomString;
};

export const genSlug = (title: string): string => {
  return (
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]\s-/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-') +
    '-' +
    Math.random().toString(36).slice(2)
  );
};
