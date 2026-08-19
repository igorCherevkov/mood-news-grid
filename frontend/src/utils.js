export const escapeHtml = (text) => {
  return text.replace(
    /[&<>]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c],
  );
};

export const highlight = (text, tokens) => {
  let out = escapeHtml(text || "");

  if (!tokens || !tokens.length) return out;

  [...tokens]
    .sort((a, b) => b.length - a.length)
    .forEach((t) => {
      const safe = escapeHtml(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      out = out.replace(new RegExp(safe, "g"), (m) => `<mark>${m}</mark>`);
    });

  return out;
};

export const formatDate = (date) => {
  const dateJs = new Date(date);

  if (isNaN(dateJs)) return "";

  return dateJs.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};
