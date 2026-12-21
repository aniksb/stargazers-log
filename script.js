const repositoryList = document.querySelector("#repository-list");
const statusMessage = document.querySelector("#status");

function renderRepositories(repositories) {
  if (!Array.isArray(repositories)) {
    throw new TypeError("Repository data must be a list.");
  }

  const items = repositories.map((repository) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const description = document.createElement("p");
    const date = document.createElement("time");

    link.href = repository.url;
    link.textContent = repository.name;
    description.textContent = repository.description;
    date.dateTime = repository.starredAt;
    date.textContent = `Starred on ${repository.starredAt}`;

    item.append(link, description, date);
    return item;
  });

  repositoryList.replaceChildren(...items);
  statusMessage.textContent = `${items.length} starred ${
    items.length === 1 ? "repository" : "repositories"
  }`;
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load events.json (${response.status}).`);
    }

    renderRepositories(await response.json());
  } catch (error) {
    statusMessage.textContent = "Starred repositories could not be loaded.";
    statusMessage.classList.add("error");
    console.error("Failed to load starred repositories:", error);
  }
}

loadRepositories();
