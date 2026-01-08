function loadHTML(selector, file, callback) {
  fetch(file)
    .then((res) => res.text())
    .then((html) => {
      document.querySelector(selector).innerHTML = html;
      if (callback) callback();
    });
}
