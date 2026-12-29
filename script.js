
fetch("ferrari.txt")
  .then(response => response.text())
  .then(data => {
    document.querySelector(".hero-image").style.backgroundImage =
      `url("${data.trim()}")`;

    console.log("Ferrari geladen!");
  })
  .catch(error => console.error(error));
