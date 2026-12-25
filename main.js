// Contact form: GitHub Pages cannot receive form posts, so build an email instead.
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const name = data.get("name").trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${data.get("message").trim()}\n\n${name}`);
  window.location.href = `mailto:shaquainhazell@gmail.com?subject=${subject}&body=${body}`;
});
