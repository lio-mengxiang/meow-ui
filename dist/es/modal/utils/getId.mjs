let t = 0;
function e(n) {
  return n.id ? n.id : (t = (t + 1) % 1001, Date.now().toString(36) + Math.random().toString(36).slice(2) + t);
}
export {
  e as getId
};
