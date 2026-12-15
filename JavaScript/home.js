const filterButtons = document.querySelectorAll("#filters .filter-btn");
const homeNews = document.getElementById("home-news");
const newsResultsStatus = document.getElementById("news-results-status");

function showNews(category) {
    // Clear the previous cards before displaying the new selection.
    homeNews.replaceChildren();

    let matchingArticles = articles;

    if (category !== "All Categories") {
        matchingArticles = articles.filter(function (article) {
            return article.category === category;
        });
    }
    newsResultsStatus.textContent =
        "Showing " + Math.min(matchingArticles.length, 2) +
        " of " + matchingArticles.length + " articles.";

    if (matchingArticles.length === 0) {
        homeNews.textContent = "No articles in this category yet.";
        return;
    }

    // Show up to two matching articles on the home page.
    matchingArticles.slice(0, 2).forEach(function (article) {
        const card = document.createElement("article");
        card.className = "news-card";
        // Keep a space for the photo, even while the image path is empty.
        const media = document.createElement("div");
        media.className = "news-card-media";
        if (article.image) {
            const image = document.createElement("img");
            image.src = article.image;
            image.alt = article.imageAlt;
            image.width = 320;
            image.height = 240;
            media.append(image);
        }

        // Group the category, headline and summary in the right column.
        const content = document.createElement("div");
        content.className = "news-card-content";

        const tag = document.createElement("span");
        tag.className = "news-tag";
        tag.textContent = article.category;

        const heading = document.createElement("h3");
        const link = document.createElement("a");
        link.href = "news.html?id=" + article.id;
        link.textContent = article.title;
        heading.append(link);

        const summary = document.createElement("p");
        summary.textContent = article.summary;

        content.append(tag, heading, summary);
        card.append(media, content);
        homeNews.append(card);
    });
}

function selectCategory(selectedButton) {
    filterButtons.forEach(function (button) {
        const isSelected = button === selectedButton;

        button.classList.toggle("active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });

    showNews(selectedButton.textContent.trim());
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectCategory(button);
    });
});

// Start with All Categories selected when the home page opens.
selectCategory(filterButtons[0]);

// The home preview and the forum share the featured post's session state.
const likeButton = document.getElementById("forum-like");
const saveButton = document.getElementById("forum-save");
const likeCount = document.getElementById("forum-like-count");
const repliesLink = document.querySelector(".forum-replies");
const initialLikes = Number(likeCount.textContent);
const initialReplies = parseInt(repliesLink.textContent, 10);

function restoreFeaturedPreview() {
    const state = readFeaturedState();
    const liked = Boolean(state.liked);
    const saved = Boolean(state.saved);
    likeButton.setAttribute("aria-pressed", String(liked));
    saveButton.setAttribute("aria-pressed", String(saved));
    likeCount.textContent = (state.baseLikes ?? initialLikes) + Number(liked);
    likeButton.querySelector("img").src = "Assets/icons/" + (liked ? "solid" : "regular") + "-heart.svg";
    saveButton.querySelector("img").src = "Assets/icons/" + (saved ? "solid" : "regular") + "-bookmark.svg";
    const replyCount = (state.baseReplies ?? initialReplies) + (state.replies || []).length;
    repliesLink.textContent = replyCount + (replyCount === 1 ? " reply" : " replies");
}

likeButton.addEventListener("click", function () {
    writeFeaturedState({liked: !readFeaturedState().liked});
    restoreFeaturedPreview();
});

saveButton.addEventListener("click", function () {
    writeFeaturedState({saved: !readFeaturedState().saved});
    restoreFeaturedPreview();
});

// Back navigation can reuse an earlier copy of this page.
window.addEventListener("pageshow", restoreFeaturedPreview);
restoreFeaturedPreview();
