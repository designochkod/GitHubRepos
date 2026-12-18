<script>
const GITHUB_USERNAME = "GITHUB_USERNAME";

(async () => {
  const container = document.getElementById("gh-repos");

  if (!container) return;

  const style = document.createElement("style");
  style.textContent = `
    #gh-repos {
      width: 100%;
      box-sizing: border-box;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    #gh-repos .gh-repos-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      width: 100%;
      box-sizing: border-box;
    }

    #gh-repos .gh-repo-card {
      flex: 1 1 260px;
      min-width: 0;
      box-sizing: border-box;
      padding: 1rem;
      border: 1px solid #d0d7de;
      border-radius: 0.75rem;
      background: #fff;
    }

    #gh-repos .gh-repo-card h3 {
      margin: 0 0 0.5rem;
      font-size: 1.1rem;
      overflow-wrap: anywhere;
    }

    #gh-repos .gh-repo-card p {
      margin: 0 0 1rem;
      color: #57606a;
      line-height: 1.5;
    }

    #gh-repos .gh-repo-card a {
      color: #0969da;
      text-decoration: none;
    }

    #gh-repos .gh-repo-card a:hover {
      text-decoration: underline;
    }

    #gh-repos .gh-repo-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 1rem;
      color: #57606a;
      font-size: 0.875rem;
    }

    #gh-repos .gh-repos-status {
      margin: 0;
      color: #57606a;
    }

    #gh-repos details {
      margin: -0.5rem 0 1rem;
      color: #57606a;
      line-height: 1.5;
    }

    #gh-repos details summary {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: #0969da;
      cursor: pointer;
      list-style: none;
      user-select: none;
    }

    #gh-repos details summary::-webkit-details-marker {
      display: none;
    }

    #gh-repos details summary::before {
      content: "+";
      display: inline-grid;
      width: 1.15rem;
      height: 1.15rem;
      place-items: center;
      border: 1px solid currentColor;
      border-radius: 50%;
      font-size: 0.9rem;
      line-height: 1;
    }

    #gh-repos details[open] summary::before {
      content: "−";
    }

    #gh-repos details p {
      margin: 0.5rem 0 0 1.55rem;
    }
  `;
  document.head.appendChild(style);

  const showStatus = (message) => {
    const status = document.createElement("p");
    status.className = "gh-repos-status";
    status.setAttribute("role", "status");
    status.textContent = message;
    container.replaceChildren(status);
  };

  const username = GITHUB_USERNAME.trim();

  if (!username) {
    showStatus("Ange ett GitHub-användarnamn i scriptet.");
    return;
  }

  showStatus("Hämtar repositories...");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal
      }
    );

    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? "Användaren hittades inte."
          : "GitHub kunde inte lämna repositories."
      );
    }

    const repositories = await response.json();

    if (!Array.isArray(repositories) || repositories.length === 0) {
      showStatus("Inga publika repositories hittades.");
      return;
    }

    const grid = document.createElement("div");
    grid.className = "gh-repos-grid";

    for (const repo of repositories) {
      const card = document.createElement("article");
      card.className = "gh-repo-card";

      const heading = document.createElement("h3");
      const link = document.createElement("a");
      link.href = repo.html_url;
      link.textContent = repo.name;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      heading.appendChild(link);

      const words = (repo.description || "").trim().split(/\s+/).filter(Boolean);

      if (words.length === 0) {
        const description = document.createElement("p");
        description.textContent = "Ingen beskrivning.";
        card.append(heading, description);
      } else if (words.length <= 20) {
        const description = document.createElement("p");
        description.textContent = words.join(" ");
        card.append(heading, description);
      } else {
        const shortDescription = document.createElement("p");
        shortDescription.textContent = `${words.slice(0, 20).join(" ")}…`;

        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = "Visa resten";

        const remainingDescription = document.createElement("p");
        remainingDescription.textContent = words.slice(20).join(" ");

        details.append(summary, remainingDescription);
        card.append(heading, shortDescription, details);
      }

      const meta = document.createElement("div");
      meta.className = "gh-repo-meta";

      if (repo.language) {
        const language = document.createElement("span");
        language.textContent = repo.language;
        meta.appendChild(language);
      }

      const stars = document.createElement("span");
      stars.textContent = `★ ${repo.stargazers_count}`;
      meta.appendChild(stars);

      const forks = document.createElement("span");
      forks.textContent = `Forks: ${repo.forks_count}`;
      meta.appendChild(forks);

      card.appendChild(meta);
      grid.appendChild(card);
    }

    container.replaceChildren(grid);
  } catch (error) {
    showStatus(
      error.name === "AbortError"
        ? "Begäran tog för lång tid. Försök igen senare."
        : error.message || "Repositories kunde inte hämtas."
    );
  } finally {
    clearTimeout(timeoutId);
  }
})();
</script>
