const delay = (ms = 400) => new Promise<void>((res) => setTimeout(res, ms));
export default delay;
