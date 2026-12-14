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
        if (saved) searchSessionCache = JSON.parse(saved);
    } catch { /* Local browsing can restrict storage. */ }
    return searchSessionCache;
}
function saveSearchSession(session) {
    searchSessionCache = session;
    try { sessionStorage.setItem("awc-search-session-v1", JSON.stringify(session)); } catch {}
}

function collectSearchEntries() {
    // Start from a fresh copy so reopening Search never duplicates results.
    const entries = siteSearchIndex.slice();
    const session = readSearchSession();
    for (const post of session.posts) {
        entries.push({ title: post.title, group: "Forum post", text: [post.author, post.category, post.message].join(" "), url: "community.html#" + post.id });
    }
    const replies = session.replies.concat((readFeaturedState().replies || []).map(reply => ({...reply, postId: "discussion-01"})));
    const replyGroups = new Map();
    for (const reply of replies) {
        const url = "community.html#" + reply.postId;
        if (!replyGroups.has(url)) replyGroups.set(url, []);
        replyGroups.get(url).push(reply.author, reply.message);
    }
    for (const [url, messages] of replyGroups) {
        const replyURL = url + "-replies";
        const index = entries.findIndex(entry => entry.url === replyURL);
        if (index >= 0) entries[index] = {...entries[index], text: entries[index].text + " " + messages.join(" ")};
        else {
            const post = entries.find(entry => entry.url === url);
            if (post) entries.push({title: "Replies to " + post.title, group: "Forum replies", text: messages.join(" "), url: replyURL});
        }
    }
    for (const article of articles) {
        const url = "news.html?id=" + article.id;
        entries.push({title: article.title, group: "News", text: article.category + " " + article.summary, url});
        article.sections.forEach(([title, ...paragraphs], index) => {
            entries.push({title, group: article.title, text: paragraphs.join(" "), url: url + "#chapter-" + (index + 1)});
        });
        if (article.photoCredit) entries.push({title: "Photo by " + article.photoCredit.author, group: article.title,
            text: article.imageAlt + " Pexels License", url: url + "#article-figure"});
        const sources = article.sources || [];
        if (sources.length) entries.push({title: "Reporting sources", group: article.title, text: sources.map(s => s.publisher + " " + s.title).join(" "), url: url + "#sources-heading"});
        // Both published and reader comments link directly to their place in the article.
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
    const entries = collectSearchEntries().map(item => ({
        ...item, heading: searchWords(item.title), body: searchWords([item.title, item.group, item.text].join(" "))
    }));

    function updateResults() {
        const query = searchWords(input.value);
        results.replaceChildren();
        if (!query) {
            status.textContent = "Enter a keyword to search.";
            return;
        }
        const terms = query.split(" ");
        const matches = entries.filter(item => terms.every(term => item.body.includes(term)));
        function rank(item) {
            if (item.heading === query) return 3;
            if (item.heading.includes(query)) return 2;
            return Number(terms.some(term => item.heading.includes(term)));
        }
        matches.sort((a, b) => rank(b) - rank(a));
        status.textContent = matches.length ? matches.length + (matches.length === 1 ? " result" : " results") : "No results. Try another keyword.";
        for (const item of matches) {
            const row = document.createElement("li");
            const link = document.createElement("a");
            link.href = item.url;
            const title = document.createElement("strong");
            title.textContent = item.title;
            const context = document.createElement("small");
            context.textContent = item.group;
            link.append(title, context);
            if (!item.heading.includes(query) && item.text) {
                const excerpt = document.createElement("span");
                const text = item.text.trim();
                const offset = text.toLowerCase().indexOf(terms[0]);
                const start = Math.max(0, offset - 28);
                excerpt.textContent = (start ? "…" : "") + text.slice(start, start + 100) + (text.length > start + 100 ? "…" : "");
                excerpt.className = "search-excerpt";
                link.append(excerpt);
            }
            link.addEventListener("click", event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                dialog.close();
                if (link.href === location.href && location.hash) {
                    event.preventDefault();
                    window.dispatchEvent(new Event("hashchange"));
                    document.getElementById(location.hash.slice(1))?.scrollIntoView();
                }
            });
            row.append(link);
            results.append(row);
        }
    }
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

// Some browsers limit storage when an HTML file is opened from disk.
// The account still works on the current page if storage is unavailable.
try {
    isLoggedIn = sessionStorage.getItem(loginStorageKey) === "yes";
} catch {
    isLoggedIn = false;
}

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

updateLoginButton();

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
    readMore.textContent = "Read article →";

    content.append(category, heading, summary, readMore);
    link.append(media, content);
    return link;
}
window.addEventListener("pageshow", function () {
    try { isLoggedIn = sessionStorage.getItem(loginStorageKey) === "yes"; } catch {}
    updateLoginButton();
});

// The home preview and the original thread share the same session state.
// Keep the controls usable on this page even when the browser disables storage.
let featuredStateCache = {};
function readFeaturedState() {
    try {
        const saved = sessionStorage.getItem("awc-featured");
        if (saved) featuredStateCache = JSON.parse(saved);
    } catch { /* Use the in-memory copy. */ }
    return featuredStateCache;
}

function writeFeaturedState(changes) {
    featuredStateCache = {...readFeaturedState(), ...changes};
    try {
        sessionStorage.setItem("awc-featured", JSON.stringify(featuredStateCache));
    } catch { /* Changes last for the current page. */ }
}

// Show the return link after the reader has scrolled past the top of the page.
const backToTop = document.querySelector("#footer .back_to_top");
function updateBackToTop() {
    backToTop.hidden = window.scrollY <= 200;
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
window.addEventListener("pageshow", updateBackToTop);
updateBackToTop();
