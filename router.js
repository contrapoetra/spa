const routes = {
  "/": () => `
    <div class="page">
      <h1>Home</h1>
      <p>This is the home page.</p>
    </div>
  `,
  "/about": () => `
    <div class="page">
      <h1>About</h1>
      <p>This is the about page.</p>
    </div>
  `,
  "/contact": () => `
    <div class="page">
      <h1>Contact</h1>
      <p>This is the contact page.</p>
    </div>
  `
}

export function navigateTo(url) {
  history.pushState(null, null, url)
  router()
}

export function router() {
  const path = window.location.pathname
  const view = routes[path] || routes["/"]

  const app = document.getElementById("app")

  // Trigger exit animation
  app.classList.remove("fade-in")
  app.classList.add("fade-out")

  setTimeout(() => {
    app.innerHTML = view()
    app.classList.remove("fade-out")
    app.classList.add("fade-in")
  }, 200)
}

