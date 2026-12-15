function initializeArticle() {
    // Read the article id from a URL such as news.html?id=2.
    const requestedId = new URLSearchParams(window.location.search).get("id");

    const selectedArticle = requestedId === null
        ? articles[0]
        : articles.find(function (article) {
            return String(article.id) === requestedId;
        });

    if (selectedArticle) {
        renderArticle(selectedArticle);
        setupChapters();
        setupComments(selectedArticle);
        renderRelatedStories(selectedArticle);
    } else {
        document.title = "Article unavailable | At What Cost?";
        document.getElementById("article-title").textContent = "Article unavailable";
        document.getElementById("article-byline").textContent =
            "Use Back to News to choose another story.";

        document.getElementById("article-figure").hidden = true;
        document.querySelector(".article-sidebar").hidden = true;
        document.getElementById("comments").hidden = true;
        document.querySelector(".more-news").hidden = true;
    }


    // 1. Fill the shared article template.
    function renderArticle(article) {
        document.title = article.title + " | At What Cost?";
        document.getElementById("article-title").textContent = article.title;

        const category = document.getElementById("article-category");
        category.classList.add("story-tag");
        category.textContent = article.category;

        const byline = document.getElementById("article-byline");
        byline.textContent = article.byline || "Student editorial team · Sample article";

        if (article.image) {
            const cover = new Image(960, 480);
            cover.src = article.image;
            cover.alt = article.imageAlt || "";
            document.getElementById("article-cover").append(cover);
            if (article.photoCredit) {
                const credit = article.photoCredit;
                const author = document.createElement("a");
                author.href = credit.url;
                author.textContent = credit.author + " / Pexels";
                const license = document.createElement("a");
                license.href = credit.license;
                license.textContent = "Pexels License";
                document.getElementById("photo-credit").append("Illustrative photograph by ", author, " · ", license);
            }
        }

        const sections = article.sections || [["Overview", article.summary]];

        const menu = document.getElementById("chapter-links");
        const body = document.getElementById("article-sections");

        sections.forEach(function (section, index) {
            const [title, ...paragraphs] = section;
            const chapterId = "chapter-" + (index + 1);

            const heading = document.createElement("h2");
            heading.id = chapterId;
            heading.textContent = title;
            body.append(heading);

            paragraphs.forEach(function (text) {
                const paragraph = document.createElement("p");
                paragraph.textContent = text;
                body.append(paragraph);
            });

            const citations = article.sectionSources?.[index] || [];
            if (citations.length) {
                const note = document.createElement("p");
                note.className = "chapter-sources";
                note.append(citations.length === 1 ? "Source " : "Sources ");
                citations.forEach(function (number, position) {
                    const citation = document.createElement("a");
                    citation.href = "#source-" + number;
                    citation.textContent = String(number);
                    citation.setAttribute("aria-label", "Source " + number + ", " + article.sources[number - 1].publisher);
                    if (position) note.append(", ");
                    note.append(citation);
                });
                body.append(note);
            }
            const item = document.createElement("li");
            const link = document.createElement("a");
            link.href = "#" + chapterId;
            link.textContent = title;
            item.append(link);
            menu.append(item);
        });

        if (article.sources?.length) {
            const list = document.getElementById("source-list");
            article.sources.forEach(function (source, index) {
                const row = document.createElement("li");
                row.id = "source-" + (index + 1);
                const sourceLink = document.createElement("a");
                sourceLink.href = source.url;
                sourceLink.textContent = source.title;
                row.append(source.publisher + " — ", sourceLink);
                list.append(row);
            });
            list.closest("section").hidden = false;
        }
    }


    // 2. Mobile chapter menu and active reading position
    function setupChapters() {
        const toggle = document.getElementById("toggle-chapters");
        const menu = document.getElementById("chapter-menu");
        const compact = window.matchMedia("(max-width: 52rem)");
        const links = Array.from(menu.querySelectorAll('a[href^="#"]'));

        function setOpen(open) {
            menu.hidden = !open;
            toggle.setAttribute("aria-expanded", String(open));
        }

        function fitScreen() {
            setOpen(!compact.matches);
        }

        fitScreen();
        compact.addEventListener("change", fitScreen);

        toggle.addEventListener("click", function () {
            setOpen(menu.hidden);
        });

        links.forEach(function (link) {
            link.addEventListener("click", function () {
                if (compact.matches) setOpen(false);
            });
        });

        function updateChapter() {
            // Anchor jumps stop at the root scroll padding, including on compact screens.
            const marker = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 1;
            let activeLink = links[0];

            links.forEach(function (link) {
                const target = document.getElementById(link.hash.slice(1));
                if (target && target.getBoundingClientRect().top <= marker) {
                    activeLink = link;
                }
            });

            links.forEach(function (link) {
                if (link === activeLink) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        }

        window.addEventListener("scroll", updateChapter, { passive: true });
        window.addEventListener("resize", updateChapter);
        updateChapter();
    }


    // 3. Temporary comments, likes and bookmarks
    function setupComments(article) {
        const list = document.getElementById("comment-list");
        const count = document.getElementById("comment-count");
        const form = document.getElementById("comment-form");
        const input = document.getElementById("comment-text");
        const remaining = document.getElementById("comment-remaining");
        const error = document.getElementById("comment-error");

        // Handle empty and whitespace-only comments with the same inline feedback.
        form.noValidate = true;

        function updateCount() {
            count.textContent = "(" + list.children.length + ")";
        }

        function updateRemaining() {
            remaining.textContent =
                (input.maxLength - input.value.length) + " characters left";
        }

        function reactionButton(kind, initialLikes) {
            const button = document.createElement("button");
            button.type = "button";

            const icon = new Image(16, 16);
            icon.alt = "";

            const total = document.createElement("span");
            const isLike = kind === "heart";
            let selected = false;

            button.setAttribute("aria-label", isLike ? "Like comment" : "Save comment");
            button.append(icon);
            if (isLike) button.append(total);

            function draw() {
                button.setAttribute("aria-pressed", String(selected));
                const style = selected ? "solid" : "regular";
                icon.src = "Assets/icons/" + style + "-" + kind + ".svg";

                if (isLike) {
                    total.textContent = String(initialLikes + Number(selected));
                }
            }

            button.addEventListener("click", function () {
                selected = !selected;
                draw();
            });

            draw();
            return button;
        }

        function makeComment(author, message, likes, own, id) {
            const card = document.createElement("div");
            card.className = "article-comment";
            card.id = id;

            const name = document.createElement("strong");
            name.textContent = author;

            const text = document.createElement("p");
            // Treat reader input as plain text.
            text.textContent = message;

            const actions = document.createElement("div");
            actions.className = "comment-actions";
            actions.append(reactionButton("heart", likes), reactionButton("bookmark", 0));

            if (own) {
                card.classList.add("reader-comment");
                const remove = document.createElement("button");
                remove.type = "button";
                remove.className = "comment-delete";
                remove.textContent = "Delete";

                remove.addEventListener("click", function () {
                    const session = readSearchSession();
                    session.comments = session.comments.filter(c => c.id !== id);
                    saveSearchSession(session);
                    card.remove();
                    updateCount();
                });

                actions.append(remove);
            }

            card.append(name, text, actions);
            return card;
        }

        const initialComments = article.comments || [];

        initialComments.forEach(function (comment, index) {
            list.append(makeComment(comment.author, comment.message, comment.likes || 0, false, "comment-" + (index + 1)));
        });

        // A reader can add or delete comments in another history entry for this article.
        function restoreReaderComments() {
            const comments = readSearchSession().comments.filter(comment => comment.articleId === article.id);
            const savedIds = new Set(comments.map(comment => comment.id));
            for (const card of list.querySelectorAll(".reader-comment")) {
                if (!savedIds.has(card.id)) card.remove();
            }
            for (const comment of comments) {
                if (!document.getElementById(comment.id)) {
                    list.prepend(makeComment(comment.author, comment.message, 0, true, comment.id));
                }
            }
            updateCount();
        }
        restoreReaderComments();
        window.addEventListener("pageshow", function (event) {
            if (event.persisted) restoreReaderComments();
        });

        input.addEventListener("input", function () {
            error.textContent = "";
            updateRemaining();
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const message = input.value.trim();

            if (message.length === 0) {
                error.textContent = "Please write a comment first.";
                input.focus();
                return;
            }

            // common.js returns Jamie when logged in, or Anonymous Student otherwise.
            const session = readSearchSession();
            const id = "reader-" + Date.now().toString(36) + "-" + session.comments.length;
            const author = getCommentAuthor();
            session.comments.push({id, articleId: article.id, author, message});
            saveSearchSession(session);
            list.prepend(makeComment(author, message, 0, true, id));

            input.value = "";
            error.textContent = "";
            updateRemaining();
            updateCount();
        });

        updateRemaining();
    }


    // 4. Show other stories at the bottom of the article.
    function renderRelatedStories(currentArticle) {
        const container = document.getElementById("more-news");

        articles.filter(function (article) {
            return article.id !== currentArticle.id;
        }).slice(0, 4).forEach(function (article) {
            container.append(createStoryCard(article));
        });
    }
}
