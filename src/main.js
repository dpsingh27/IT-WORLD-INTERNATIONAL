import heroImage from "./assets/hero-tech.jpg";

const pages = {
  home: {
    title: "Welcome to IT World International",
    body: "We provide practical technology solutions including cloud systems, website development, software delivery, and IT support.",
  },
  about: {
    title: "About Us",
    body: "We are a technology-first team focused on reliable service, clear communication, and solutions that help businesses grow.",
  },
  services: {
    title: "Our Services",
    body: "Cloud services, software development, web design, cybersecurity support, and managed IT operations tailored to your needs.",
  },
  products: {
    title: "Products",
    body: "Explore our ready-to-deploy digital tools and business platforms for operations, customer management, and reporting.",
  },
  careers: {
    title: "Careers",
    body: "Join our team of developers, support engineers, and analysts. We value learning, ownership, and collaboration.",
  },
  blog: {
    title: "Blog",
    body: "Read our latest updates on web technology, cloud best practices, security, and product engineering insights.",
  },
  contact: {
    title: "Contact",
    body: "Reach out to discuss your project. We are happy to help with consultation, implementation, and long-term support.",
  },
};

const navItems = Object.keys(pages);

function getCurrentPage() {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  return pages[hash] ? hash : "home";
}

function render() {
  const current = getCurrentPage();
  const page = pages[current];

  document.getElementById("app").innerHTML = `
    <header class="site-header">
      <div class="container row">
        <h1 class="brand">IT World International</h1>
        <nav>
          ${navItems
            .map(
              (item) =>
                `<a class="nav-link ${item === current ? "active" : ""}" href="#${item}">${item}</a>`,
            )
            .join("")}
        </nav>
      </div>
    </header>

    <main class="container main-content">
      <section class="hero">
        <img src="${heroImage}" alt="Technology team collaboration" class="hero-image" />
        <div>
          <h2>${page.title}</h2>
          <p>${page.body}</p>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container">
        <p>© ${new Date().getFullYear()} IT World International</p>
      </div>
    </footer>
  `;
}

window.addEventListener("hashchange", render);
render();
