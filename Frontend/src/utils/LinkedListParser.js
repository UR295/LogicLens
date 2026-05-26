export const parseLinkedList = (code) => {
  const regex = /new\s+Node\s*\((\d+)\)/g;

  const values = [];

  let match;

  while ((match = regex.exec(code)) !== null) {
    values.push(Number(match[1]));
  }

  return values;
};
