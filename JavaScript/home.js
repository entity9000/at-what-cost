const filterButtons = document.querySelectorAll("#filters .filter-btn");
const homeNews = document.getElementById("home-news");

function showNews(category) {
    // Clear the previous cards before displaying the new selection.
    homeNews.replaceChildren();

    let matchingArticles = articles;

    if (category !== "All Categories") {
        matchingArticles = articles.filter(function (article) {
            return article.category === category;
        });
    }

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
    filterButtons.forEach(function(button){
        const isSelected = button === selectedButton;

        button.classList.toggle("active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });

    showNews(selectedButton.textContent.trim());
}

filterButtons.forEach(function(button){
    button.addEventListener("click",function(){
        selectCategory(button);
    });
});

// Start with All Categories selected when the home page opens。
selectCategory(filterButtons[0]);

// Community Forum: Like Button
const likeButton = document.getElementById("forum-like");
const likeCount = document.getElementById("forum-like-count");
const likeIcon = likeButton.querySelector("img");

// Read the starting count from the HTML so it only needs to be set once.
const initialLikes = Number(likeCount.textContent);

likeButton.addEventListener("click", function () {
    const isLiked = likeButton.getAttribute("aria-pressed") !== "true";

    likeButton.setAttribute("aria-pressed", String(isLiked));
    likeCount.textContent = String(initialLikes + (isLiked ? 1 : 0));

    likeIcon.src = isLiked
        ? "Assets/icons/solid-heart.svg"
        : "Assets/icons/regular-heart.svg";
});

// Community Forum: Save Button
const saveButton = document.getElementById("forum-save");
const saveIcon = saveButton.querySelector("img");

saveButton.addEventListener("click", function () {
    const isSaved = saveButton.getAttribute("aria-pressed") !== "true";

    saveButton.setAttribute("aria-pressed", String(isSaved));

    saveIcon.src = isSaved
        ? "Assets/icons/solid-bookmark.svg"
        : "Assets/icons/regular-bookmark.svg";
});
function restoreFeaturedPreview() {
    const state = readFeaturedState();
    likeButton.setAttribute("aria-pressed", String(!!state.liked));
    likeCount.textContent = String(initialLikes + Number(!!state.liked));
    likeIcon.src = "Assets/icons/" + (state.liked ? "solid" : "regular") + "-heart.svg";
    saveButton.setAttribute("aria-pressed", String(!!state.saved));
    saveIcon.src = "Assets/icons/" + (state.saved ? "solid" : "regular") + "-bookmark.svg";
    document.querySelector(".forum-replies").textContent = (6 + (state.replies || []).length) + " replies";
}
likeButton.addEventListener("click", () => writeFeaturedState({liked:likeButton.getAttribute("aria-pressed") === "true"}));
saveButton.addEventListener("click", () => writeFeaturedState({saved:saveButton.getAttribute("aria-pressed") === "true"}));
window.addEventListener("pageshow", restoreFeaturedPreview);
restoreFeaturedPreview();

