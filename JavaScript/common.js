// Shared header elements
const siteNav = document.getElementById("nav");
const menuButton = document.getElementById("menu");
const searchButton = document.getElementById("search");
const loginButton = document.getElementById("login");


// 1. Highlight the current navigation link

function highlightCurrentPage() {
    const filename = window.location.pathname.split("/").pop() || "index.html";

    // Article detail pages belong to the News section.
    const currentPage = filename === "article.html" ? "news.html" : filename;

    siteNav.querySelectorAll("a[href]").forEach(function (link) {
        const isCurrent = link.getAttribute("href") === currentPage;

        link.classList.toggle("active", isCurrent);

        if (isCurrent) {
            link.setAttribute(
                "aria-current",
                filename === "news.html" && new URLSearchParams(location.search).has("id") ? "location" : "page"
            );
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

highlightCurrentPage();


// 2. Open and close the mobile menu

function setMenuOpen(open) {
    siteNav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", function () {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!open);
    // Move keyboard focus to the first navigation link.
    if (!open) {
        const firstLink = siteNav.querySelector("a");
        if (firstLink) {
            firstLink.focus();
        }
    }
});

document.addEventListener("click", function (event) {
    const insideMenu = siteNav.contains(event.target);
    const onMenuButton = menuButton.contains(event.target);

    if (!insideMenu && !onMenuButton) {
        setMenuOpen(false);
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuButton.focus();
    }
});

// Reset the menu when switching between desktop and compact layouts.
window.matchMedia("(max-width: 80rem)").addEventListener("change", function () {
    setMenuOpen(false);
});


// 3. Shared dialog for search and login

function openSiteDialog(title, markup) {
    setMenuOpen(false);

    const dialog = document.createElement("dialog");
    dialog.className = "site-dialog";
    dialog.setAttribute("aria-labelledby", "site-dialog-title");

    // The markup passed here consists only of templates written in this file.
    dialog.innerHTML = `
        <div class="dialog-header">
            <h2 id="site-dialog-title"></h2>
            <button type="button" class="dialog-close" aria-label="Close">
                &times;
            </button>
        </div>
        ${markup}
    `;

    dialog.querySelector("h2").textContent = title;

    dialog.querySelector(".dialog-close").addEventListener("click", function () {
        dialog.close();
    });

    // Native dialogs also close when the user presses Escape.
    dialog.addEventListener("close", function () {
        dialog.remove();
    });

    document.body.append(dialog);
    dialog.showModal();

    return dialog;
}


// 4. Search the whole site offline
// One tab keeps its published contributions searchable as readers move between pages.
let searchSessionCache = { posts: [], replies: [], comments: [] };
function readSearchSession() {
    try {
        const saved = sessionStorage.getItem("awc-search-session-v1");
        if (saved) {
            const session = JSON.parse(saved);
            searchSessionCache = {
                ...session,
                posts: session.posts || [],
                replies: session.replies || [],
                comments: session.comments || []
            };
        }
    } catch { /* Local browsing can restrict storage. */ }
    return searchSessionCache;
}
function saveSearchSession(session) {
    searchSessionCache = session;
    try { sessionStorage.setItem("awc-search-session-v1", JSON.stringify(session)); } catch {}
}

function collectSearchEntries() {
    // Add reader contributions to a fresh index each time the search dialog opens.
    const entries = siteSearchIndex.map(entry => ({...entry}));
    const session = readSearchSession();
    for (const post of session.posts) {
        entries.push({
            title: post.title,
            group: "Forum post",
            text: [post.author, post.category, post.message].join(" "),
            url: "community.html#" + post.id
        });
    }

    // All replies to a thread open the same panel, so they share one search result.
    const byUrl = new Map();
    for (const entry of entries) byUrl.set(entry.url, entry);

    const featuredReplies = readFeaturedState().replies || [];
    for (const reply of session.replies.concat(featuredReplies)) {
        // Older replies on the home preview were saved without the featured post ID.
        const postUrl = "community.html#" + (reply.postId || "discussion-01");
        const panelUrl = postUrl + "-replies";
        let panel = byUrl.get(panelUrl);
        if (!panel) {
            const post = byUrl.get(postUrl);
            if (!post) continue;
            panel = {
                title: "Replies to " + post.title,
                group: "Forum replies",
                text: "",
                url: panelUrl
            };
            entries.push(panel);
            byUrl.set(panelUrl, panel);
        }
        panel.text += " " + reply.author + " " + reply.message;
    }

    for (const article of articles) {
        const url = "news.html?id=" + article.id;
        entries.push({
            title: article.title,
            group: "News",
            text: article.category + " " + article.summary,
            url
        });
        article.sections.forEach(([title, ...paragraphs], index) => {
            entries.push({
                title,
                group: article.title,
                text: paragraphs.join(" "),
                url: url + "#chapter-" + (index + 1)
            });
        });
        if (article.photoCredit) {
            entries.push({
                title: "Photo by " + article.photoCredit.author,
                group: article.title,
                text: article.imageAlt + " Pexels License",
                url: url + "#article-figure"
            });
        }
        if (article.sources?.length) {
            const sources = article.sources.map(source => source.publisher + " " + source.title);
            entries.push({
                title: "Reporting Sources",
                group: article.title,
                text: sources.join(" "),
                url: url + "#sources-heading"
            });
        }

        // Link both the prewritten comments and the reader's comments to the article.
        const publishedComments = (article.comments || []).map((comment, index) => ({
            ...comment,
            id: "comment-" + (index + 1)
        }));
        const readerComments = session.comments.filter(comment => comment.articleId === article.id);
        for (const comment of publishedComments.concat(readerComments)) {
            entries.push({
                title: "Comment by " + comment.author,
                group: article.title,
                text: comment.message,
                url: url + "#" + comment.id
            });
        }
    }
    return entries;
}

function searchWords(value) {
    return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function findSearchMatches(entries, query) {
    const terms = query.split(" ");
    const matches = [];
    for (const entry of entries) {
        if (!terms.every(term => entry.body.includes(term))) continue;

        // Prefer an exact headline, then a phrase in the headline, then individual words.
        if (entry.heading === query) entry.score = 3;
        else if (entry.heading.includes(query)) entry.score = 2;
        else if (terms.some(term => entry.heading.includes(term))) entry.score = 1;
        else entry.score = 0;
        matches.push(entry);
    }
    return matches.sort((first, second) => second.score - first.score);
}

function createSearchResult(item, query) {
    const row = document.createElement("li");
    const link = document.createElement("a");
    link.href = item.url;
    const title = document.createElement("strong");
    title.textContent = item.title;
    const context = document.createElement("small");
    context.textContent = item.group;
    link.append(title, context);

    if (!item.heading.includes(query) && item.text) {
        const text = item.text.trim();
        const firstWord = query.split(" ")[0];
        const offset = text.toLowerCase().indexOf(firstWord);
        const start = Math.max(0, offset - 28);
        const end = start + 100;
        const excerpt = document.createElement("span");
        excerpt.className = "search-excerpt";
        excerpt.textContent = (start ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
        link.append(excerpt);
    }
    row.append(link);
    return row;
}

searchButton.addEventListener("click", function () {
    const dialog = openSiteDialog("Search website", `
        <label for="site-search-input">Search the whole site</label>
        <input type="search" id="site-search-input" placeholder="Try UTAPS, a username or a topic">
        <p class="search-status" role="status"></p>
        <ul class="search-results"></ul>
    `);
    const input = dialog.querySelector("input");
    const results = dialog.querySelector(".search-results");
    const status = dialog.querySelector(".search-status");
    const entries = collectSearchEntries();
    for (const entry of entries) {
        entry.heading = searchWords(entry.title);
        entry.body = searchWords([entry.title, entry.group, entry.text].join(" "));
    }

    function updateResults() {
        const query = searchWords(input.value);
        results.replaceChildren();
        if (!query) {
            status.textContent = "Enter a keyword to search.";
            return;
        }
        const matches = findSearchMatches(entries, query);
        if (matches.length === 0) {
            status.textContent = "No results. Try another keyword.";
            return;
        }
        status.textContent = matches.length + (matches.length === 1 ? " result" : " results");
        for (const item of matches) results.append(createSearchResult(item, query));
    }

    results.addEventListener("click", function (event) {
        const link = event.target.closest("a");
        if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        dialog.close();
        // Selecting the current address again should reopen a collapsed answer or thread.
        if (link.href === location.href && location.hash) {
            event.preventDefault();
            window.dispatchEvent(new Event("hashchange"));
            document.getElementById(location.hash.slice(1))?.scrollIntoView();
        }
    });
    input.addEventListener("input", updateResults);
    updateResults();
    input.focus();
});


// 5. Demo login and logout

const demoAccount = {
    email: "student@example.com",
    password: "student123",
    nickname: "Jamie"
};

const loginStorageKey = "at-what-cost-demo-login";
let isLoggedIn = false;

function updateLoginButton() {
    loginButton.replaceChildren();
    loginButton.classList.toggle("profile-button", isLoggedIn);

    if (!isLoggedIn) {
        loginButton.textContent = "Login";
        return;
    }

    const avatar = document.createElement("span");
    avatar.className = "profile-avatar";

    const icon = document.createElement("img");
    icon.src = "Assets/icons/solid-user.svg";
    icon.alt = "";
    icon.width = 16;
    icon.height = 16;

    const name = document.createElement("span");
    name.textContent = demoAccount.nickname;

    avatar.append(icon);
    loginButton.append(avatar, name);
}

function setLoginState(value) {
    isLoggedIn = value;

    try {
        if (value) {
            sessionStorage.setItem(loginStorageKey, "yes");
        } else {
            sessionStorage.removeItem(loginStorageKey);
        }
    } catch {
        // isLoggedIn still holds the current page's state.
    }

    updateLoginButton();
}

// The article comment form can call this function when it is built.
function getCommentAuthor() {
    return isLoggedIn ? demoAccount.nickname : "Anonymous Student";
}

function restoreLogin() {
    try {
        isLoggedIn = sessionStorage.getItem(loginStorageKey) === "yes";
    } catch {
        // Keep the current page's value when local-file storage is unavailable.
    }
    updateLoginButton();
}

restoreLogin();
window.addEventListener("pageshow", restoreLogin);

loginButton.addEventListener("click", function () {
    if (isLoggedIn) {
        const profile = openSiteDialog(demoAccount.nickname, `
            <p>You are signed in to the demo account.</p>
            <button type="button" class="primary-btn" id="logout-button">
                Log out
            </button>
        `);

        profile.querySelector("#logout-button").addEventListener("click", function () {
            setLoginState(false);
            profile.close();
        });

        return;
    }

    const dialog = openSiteDialog("Welcome back", `
        <p class="dialog-note">
            Demo email: <strong>student@example.com</strong><br>
            Demo password: <strong>student123</strong>
        </p>

        <form id="login-form" novalidate>
            <label for="login-email">Email</label>
            <input type="email" id="login-email" required>

            <label for="login-password">Password</label>
            <input type="password" id="login-password"
                   aria-describedby="login-error" required>

            <button type="button" class="password-toggle"
                    id="toggle-password">
                Show password
            </button>

            <p class="form-error" id="login-error" role="alert"></p>

            <button type="submit" class="primary-btn">Log in</button>
        </form>
    `);

    const form = dialog.querySelector("#login-form");
    const email = dialog.querySelector("#login-email");
    const password = dialog.querySelector("#login-password");
    const toggle = dialog.querySelector("#toggle-password");
    const error = dialog.querySelector("#login-error");

    toggle.addEventListener("click", function () {
        const show = password.type === "password";

        password.type = show ? "text" : "password";
        toggle.textContent = show ? "Hide password" : "Show password";
    });

    form.addEventListener("input", function () {
        error.textContent = "";
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (email.value.trim() === "") {
            error.textContent = "Enter your email address.";
            email.focus();
            return;
        }

        if (!email.validity.valid) {
            error.textContent = "Enter a valid email address.";
            email.focus();
            return;
        }

        if (password.value === "") {
            error.textContent = "Enter your password.";
            password.focus();
            return;
        }

        const correctEmail =
            email.value.trim().toLowerCase() === demoAccount.email;
        const correctPassword = password.value === demoAccount.password;

        if (!correctEmail || !correctPassword) {
            error.textContent = "Use the demo email and password shown above.";
            return;
        }

        setLoginState(true);
        dialog.close();
    });

    email.focus();
});

// Create a news card shared by the listing and related-news sections.
function createStoryCard(article) {
    const link = document.createElement("a");
    link.className = "story-card";
    link.href = "news.html?id=" + encodeURIComponent(article.id);

    const media = document.createElement("div");
    media.className = "story-media";

    if (article.image) {
        const image = new Image(640, 400);
        image.src = article.image;
        image.alt = article.imageAlt || "";
        media.append(image);
    }

    const content = document.createElement("div");
    content.className = "story-copy";

    const category = document.createElement("span");
    category.className = "story-tag";
    category.textContent = article.category;

    const heading = document.createElement("h3");
    heading.textContent = article.title;

    const summary = document.createElement("p");
    summary.textContent = article.summary;

    const readMore = document.createElement("span");
    readMore.className = "story-read";
    readMore.textContent = "Read Article →";

    content.append(category, heading, summary, readMore);
    link.append(media, content);
    return link;
}

// The home preview and the original thread share this state.
let featuredStateCache = {};
function readFeaturedState() {
    try {
        const saved = sessionStorage.getItem("awc-featured");
        if (saved) featuredStateCache = JSON.parse(saved) || {};
    } catch { /* Local files can have restricted storage. */ }
    return featuredStateCache;
}

function writeFeaturedState(changes) {
    featuredStateCache = {...readFeaturedState(), ...changes};
    try {
        sessionStorage.setItem("awc-featured", JSON.stringify(featuredStateCache));
    } catch { /* The changes remain available on the current page. */ }
}

// Show the return link after the reader has scrolled past the top of the page.
const backToTop = document.querySelector("#footer .back_to_top");
function updateBackToTop() {
    backToTop.hidden = window.scrollY <= 200;
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
window.addEventListener("pageshow", updateBackToTop);
updateBackToTop();

// Skip Navigation
const skipLink = document.querySelector(".skip");
if (skipLink){
    skipLink.addEventListener("click", function (event){
        const mainContent = document.getElementById("main");

        if (mainContent){
            event.preventDefault();
            mainContent.focus();
            mainContent.scrollIntoView();
        }
    });
}


