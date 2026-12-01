/* Applied Lab 3-3: Create GitHub repository links here. */
function buildRepositoryLinks() {
    // GitHub Pages host looks like: yourusername.github.io
    const host = window.location.hostname;
    const username = host.split(".")[0];

    // The first nonempty path segment is the repository name
    // e.g. /cis181_villanueva_d/lab3-3/index.html -> cis181_villanueva_d
    const segments = window.location.pathname.split("/").filter(function (part) {
        return part !== "";
    });
    const repository = segments[0];

    // Replace every placeholder with a link to its folder on GitHub
    const placeholders = document.querySelectorAll(".repository-link[data-repo-folder]");

    placeholders.forEach(function (placeholder) {
        const folder = placeholder.getAttribute("data-repo-folder");
        const link = document.createElement("a");

        link.className = "repository-link";
        link.href = "https://github.com/" + username + "/" + repository + "/tree/main/" + folder + "/";
        link.textContent = "View " + folder + " on GitHub";

        placeholder.replaceWith(link);
    });
}

// Build the links after the page has loaded
window.addEventListener("load", buildRepositoryLinks);
