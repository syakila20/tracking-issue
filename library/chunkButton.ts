/* eslint-disable @typescript-eslint/no-explicit-any */
export const chunkButtons = (buttons: any[], chunkSize: number) => {
  const result: any[] = [];
  for (let i = 0; i < buttons.length; i += chunkSize) {
    result.push(buttons.slice(i, i + chunkSize));
  }
  return result;
};
