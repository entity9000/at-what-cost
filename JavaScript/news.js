// A single News page supports both the listing and individual article URLs.
if (new URLSearchParams(location.search).has("id")) {
    const template = document.getElementById("article-template");
    const articleMain = template.content.firstElementChild.cloneNode(true);
    articleMain.id = "main";
    document.getElementById("main").replaceWith(articleMain);
    initializeArticle();
} else {
    initializeNewsListing();
}

function initializeNewsListing() {
    // Keep the recommended list in editorial order while ranking the four featured stories.
    const featuredStories = articles.slice()
        .sort((first, second) => second.views - first.views)
        .slice(0, 4);
    const featuredTrack = document.getElementById("featured-track");
    const carouselDots = document.getElementById("carousel-dots");
    const previousSlide = document.getElementById("previous-slide");
    const nextSlide = document.getElementById("next-slide");
    const autoplayButton = document.getElementById("toggle-autoplay");
    const controls = document.querySelector(".carousel-controls");

    const slideDuration = 6000;
    let currentSlide = 0;
    let progressAnimation = null;
    let userPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const slides = [];
    const dots = [];

    // Create the slides once so CSS can animate the same track between positions.
    featuredStories.forEach(function (article, index) {
        const slide = document.createElement("div");
        slide.className = "featured-slide";

        const card = createStoryCard(article);
        const views = document.createElement("span");
        views.className = "story-views";

        const count = Number(article.views ?? 0);
        views.textContent = count.toLocaleString("en-CA") + " demo views";
        card.querySelector(".story-tag").after(views);

        slide.append(card);
        featuredTrack.append(slide);
        slides.push(slide);

        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot";
        dot.setAttribute("aria-label", "Show story " + (index + 1) + ": " + article.title);
        dot.setAttribute("aria-controls", "featured-track");
        dot.innerHTML = '<span class="dot-track"><span class="dot-fill"></span></span>';

        dot.addEventListener("click", function () {
            showSlide(index);
        });

        carouselDots.append(dot);
        dots.push(dot);
    });

    // The same animation fills the dot and determines when the story changes.
    function updatePlayback() {
        autoplayButton.textContent = userPaused ? "Play" : "Pause";
        autoplayButton.setAttribute(
            "aria-label",
            userPaused ? "Play slideshow" : "Pause slideshow"
        );

        if (!progressAnimation) return;

        const readingFocusedStory = featuredTrack.contains(document.activeElement);
        const dialogOpen = Boolean(document.querySelector("dialog[open]"));

        if (userPaused || document.hidden || readingFocusedStory || dialogOpen) {
            progressAnimation.pause();
        } else {
            progressAnimation.play();
        }
    }

    function showSlide(index) {
        const total = featuredStories.length;
        if (total === 0) return;

        if (progressAnimation) {
            progressAnimation.onfinish = null;
            progressAnimation.cancel();
        }

        currentSlide = (index + total) % total;
        featuredTrack.style.transform = "translateX(-" + currentSlide * 100 + "%)";

        slides.forEach(function (slide, position) {
            const selected = position === currentSlide;

            // Only the visible slide should receive keyboard focus.
            slide.inert = !selected;
            dots[position].setAttribute("aria-pressed", String(selected));
        });

        if (total < 2) return;

        const fill = dots[currentSlide].querySelector(".dot-fill");

        progressAnimation = fill.animate(
            [
                { transform: "scaleX(0)" },
                { transform: "scaleX(1)" }
            ],
            { duration: slideDuration, fill: "forwards" }
        );

        progressAnimation.onfinish = function () {
            showSlide(currentSlide + 1);
        };

        updatePlayback();
    }

    previousSlide.addEventListener("click", function () {
        showSlide(currentSlide - 1);
    });

    nextSlide.addEventListener("click", function () {
        showSlide(currentSlide + 1);
    });

    autoplayButton.addEventListener("click", function () {
        userPaused = !userPaused;
        updatePlayback();
    });

    controls.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            showSlide(currentSlide + (event.key === "ArrowRight" ? 1 : -1));
        }
    });

    document.addEventListener("visibilitychange", updatePlayback);
    featuredTrack.addEventListener("focusin", updatePlayback);
    featuredTrack.addEventListener("focusout", function () {
        setTimeout(updatePlayback, 0);
    });

    // The shared login and search dialogs are appended directly to the body.
    new MutationObserver(updatePlayback).observe(document.body, { childList: true });

    if (featuredStories.length < 2) {
        controls.style.display = "none";
    }

    if (featuredStories.length > 0) {
        showSlide(0);
    } else {
        featuredTrack.textContent = "No featured stories yet.";
    }


    // Recommended News
    const recommendedNews = document.getElementById("recommended-news");

    articles.forEach(function (article) {
        recommendedNews.append(createStoryCard(article));
    });
}
