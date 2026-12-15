// DOM Selection - Selects the main forum elements and interactive controls.
const categoryButtons = document.querySelectorAll(".category-button");
let discussionCards = document.querySelectorAll(".discussion-card");
const discussionTitle = document.getElementById("discussion-title");
const searchInput = document.getElementById("discussion-search-input");
const noResults = document.getElementById("no-results");
const savedPostsButton = document.getElementById("saved-posts-button");
const myDiscussionsButton = document.getElementById("my-discussions-button");
const discussionResultsStatus = document.getElementById("discussion-results-status");

// Display Settings - Defines the initial number of visible discussions and the selected category.
const loadMoreButton = document.getElementById("load-more-button");
const loadMoreContainer = loadMoreButton.parentElement;
let displayLimit = 4;
let selectedCategory = "All Discussions";

// Accessibility state of sidebar buttons.
function updateCategoryState(){
    categoryButtons.forEach(function(button){
        button.setAttribute(
            "aria-pressed",
            String(button.classList.contains("sidebar-active"))
        );
    });
    savedPostsButton.setAttribute(
        "aria-pressed",
        String(savedPostsButton.classList.contains("sidebar-active"))
    );
    myDiscussionsButton.setAttribute(
        "aria-pressed",
        String(myDiscussionsButton.classList.contains("sidebar-active"))
    );
}

// Discussion Filtering - Filters posts by category, search terms and user activity.
function filterDiscussions(){
    updateCategoryState();
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCards = 0;
    let matchingCards = 0;
    discussionCards = document.querySelectorAll(".discussion-card");
    discussionCards.forEach(function(card){
        const cardCategory = card.getAttribute("data-category");
        const cardText = card.textContent.toLowerCase();
        // Filter discussions by the user's saved posts.
        let matchesCategory = selectedCategory === "All Discussions" || selectedCategory === cardCategory;
        if(selectedCategory === "Saved Posts"){
            const saveButton = card.querySelector(".save-button");
            matchesCategory = saveButton.classList.contains("save-active");
        }
        // Filter discussions created by the current user.
        if(selectedCategory === "My Discussions"){
            matchesCategory = card.getAttribute("data-author") === "You";
        }
        // Check whether the discussion matches the search input.
        const matchesSearch = cardText.includes(searchText);
        // Count all discussions that match the current filters.
        if(matchesCategory && matchesSearch){
            matchingCards = matchingCards + 1;
        }
        // Display matching discussions within the current display limit.
        if(matchesCategory && matchesSearch &&
            visibleCards < displayLimit){
                card.classList.remove("discussion-hidden");
                visibleCards = visibleCards + 1;
            }else{
                card.classList.add("discussion-hidden");
            }
    });
// Display the no-results message when no discussions are visible.
    if(visibleCards === 0){
        noResults.classList.remove("discussion-hidden");
    }else{
        noResults.classList.add("discussion-hidden");
    }
// Control the visibility of the Load More button.
    if(matchingCards > displayLimit){
        loadMoreContainer.classList.remove("discussion-hidden");
    }else{
        loadMoreContainer.classList.add("discussion-hidden");
    }
// Update the results status if the status element is present.
    if(discussionResultsStatus){
        let statusText;
        if(matchingCards === 0){
            statusText = "Showing 0 discussions. No matching discussions found.";
        }else if(matchingCards === 1){   
            statusText = "Showing 1 of 1 discussion.";
        }else{
            statusText = "Showing " + visibleCards + " of " + matchingCards + " discussions.";
        }

        // Avoid announcing the same message repeatedly.
        if(discussionResultsStatus.textContent !== statusText){
            discussionResultsStatus.textContent = statusText;
        }
    }
}

// Category Navigation - Updates the selected category and refreshes the discussion list.
categoryButtons.forEach(function(button){
    button.addEventListener("click", function(){
        selectedCategory = button.getAttribute("data-category");
        categoryButtons.forEach(function(item){
            item.classList.remove("sidebar-active");
        });
        savedPostsButton.classList.remove("sidebar-active");
        myDiscussionsButton.classList.remove("sidebar-active");
        button.classList.add("sidebar-active");
        discussionTitle.innerHTML = selectedCategory;
        displayLimit = 4;
        filterDiscussions();
    });
});

// Live Search - Updates the discussion list as the user types.
searchInput.addEventListener("input", function(){
    displayLimit = 4;
    filterDiscussions();
});

// Apply the initial discussion filters when the page loads.
filterDiscussions();

// Discussion Sorting - Sorts posts by date, likes or replies.
const discussionSort = document.getElementById("discussion-sort");
function sortDiscussions(){
    const sortOption = discussionSort.value;
    const cards = Array.from(discussionCards);
    cards.sort(function(a, b){
        if(sortOption === "recent"){
            return parseInt(a.getAttribute("data-hours")) - parseInt(b.getAttribute("data-hours"));
        }else if(sortOption === "popular"){
            return parseInt(b.querySelector(".like-count").textContent) -
                   parseInt(a.querySelector(".like-count").textContent);    
        }else if(sortOption === "replies"){
            return parseInt(b.querySelector(".reply-button span").textContent) -
                   parseInt(a.querySelector(".reply-button span").textContent);
        }else{
            return parseInt(b.getAttribute("data-hours")) -
                   parseInt(a.getAttribute("data-hours"));
        }
    });
// Reorder the discussion cards according to the selected sorting option.
    cards.forEach(function(card){
        noResults.parentElement.insertBefore(card, noResults);
    });   
    filterDiscussions();
}
discussionSort.addEventListener("change", sortDiscussions);
// Like Function - Allows users to like or unlike discussions and updates the like count.
function setupLikeButton(button) {
    const count = button.querySelector(".like-count");
    const icon = button.querySelector(".interaction-icon");
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", function () {
        const liked = button.classList.toggle("like-active");
        button.setAttribute("aria-pressed", String(liked));
        icon.classList.toggle("fa-solid", liked);
        icon.classList.toggle("fa-regular", !liked);
        count.textContent = Number(count.textContent) + (liked ? 1 : -1);
        if (button.closest(".discussion-card").id === "discussion-01") {
            writeFeaturedState({liked});
        }
    });
}
document.querySelectorAll(".like-button").forEach(setupLikeButton);

// The Saved Posts filter reads the same state as the icon and button label.
function displayBookmark(button, saved) {
    button.classList.toggle("save-active", saved);
    button.setAttribute("aria-pressed", String(saved));
    const icon = button.querySelector(".interaction-icon");
    icon.classList.toggle("fa-solid", saved);
    icon.classList.toggle("fa-regular", !saved);
    button.querySelector(".save-text").textContent = saved ? "Saved" : "Save";
}

function setupSaveButton(button) {
    button.setAttribute("aria-label", "Save post");
    displayBookmark(button, false);
    button.addEventListener("click", function () {
        const id = button.closest(".discussion-card").id;
        const saved = !button.classList.contains("save-active");
        if (id === "discussion-01") {
            writeFeaturedState({saved});
        } else {
            const session = readSearchSession();
            const ids = (session.savedPostIds || []).filter(postId => postId !== id);
            if (saved) ids.push(id);
            session.savedPostIds = ids;
            saveSearchSession(session);
        }
        displayBookmark(button, saved);
        filterDiscussions();
        if (selectedCategory === "Saved Posts" && !saved) savedPostsButton.focus();
    });
}
document.querySelectorAll(".save-button").forEach(setupSaveButton);
// Saved Posts - Displays only the discussions saved by the current user.
savedPostsButton.addEventListener("click", function(){
    selectedCategory = "Saved Posts";
    categoryButtons.forEach(function(button){
        button.classList.remove("sidebar-active");
    });
    myDiscussionsButton.classList.remove("sidebar-active");
    savedPostsButton.classList.add("sidebar-active");
    discussionTitle.innerHTML = "Saved Posts";
    displayLimit = 4;
    filterDiscussions();
});
// Reply Function - Manages the expandable reply panel and reply submission.
function appendPublishedReply(replyList, reply) {
    const newReply = document.createElement("div");
    newReply.classList.add("reply-entry", "session-reply");
    const replyAuthor = document.createElement("p");
    replyAuthor.classList.add("reply-author");
    replyAuthor.textContent = reply.author;
    const replyTime = document.createElement("p");
    replyTime.classList.add("reply-time");
    replyTime.textContent = "Just now";
    const replyMessage = document.createElement("p");
    replyMessage.classList.add("reply-message");
    replyMessage.textContent = reply.message;
    // Insert the new reply into the existing discussion reply list.
    newReply.appendChild(replyAuthor);
    newReply.appendChild(replyTime);
    newReply.appendChild(replyMessage);
    replyList.appendChild(newReply);
}

function setupReplyFunction(card){
    const replyButton = card.querySelector(".reply-button");
    const replyPanel = card.querySelector(".reply-panel");
    if(replyPanel === null){
        return;
    }
    const replyArrow = card.querySelector(".reply-arrow");
    const replyCount = card.querySelector(".reply-count");
    const replyForm = card.querySelector(".reply-form");
    const replyInput = card.querySelector(".reply-input");
    const replyList = card.querySelector(".reply-list");
// Connect the button to the unique reply panel ID.
    replyButton.setAttribute(
        "aria-controls",
        replyPanel.id
    );
    replyButton.setAttribute(
        "aria-expanded",
        String(!replyPanel.classList.contains("discussion-hidden"))
    );
// Reply Panel - Opens and closes the discussion reply section.
    replyButton.addEventListener("click", function(){
        if(replyPanel.classList.contains("discussion-hidden")){
            replyPanel.classList.remove("discussion-hidden");
            replyButton.classList.add("reply-active");
            replyArrow.classList.remove("fa-chevron-down");
            replyArrow.classList.add("fa-chevron-up");
            replyButton.setAttribute("aria-expanded", "true");
        }else{
            replyPanel.classList.add("discussion-hidden");
            replyButton.classList.remove("reply-active");
            replyArrow.classList.remove("fa-chevron-up");
            replyArrow.classList.add("fa-chevron-down");
            replyButton.setAttribute("aria-expanded", "false");
        }
    });
// Reply Submission - Validates the reply input before creating a new reply.
    replyInput.addEventListener("input", () => replyInput.setCustomValidity(""));
    replyForm.addEventListener("submit", function(event){
        event.preventDefault();
        const replyText = replyInput.value.trim();
        if (replyText === "") {
            replyInput.setCustomValidity("Please enter a reply.");
            replyInput.reportValidity();
            return;
        }
        // Create the new reply and its author, time and message elements.
        const reply = {postId: card.id, author: getCommentAuthor(), message: replyText};
        appendPublishedReply(replyList, reply);
        if (card.id === "discussion-01") {
            const replies = readFeaturedState().replies || [];
            writeFeaturedState({replies: [...replies, reply]});
        } else {
            const session = readSearchSession();
            session.replies.push(reply);
            saveSearchSession(session);
        }
        // Update the reply count, clear the input and scroll to the latest reply.
        let currentReplies = parseInt(replyCount.textContent);
        if(currentReplies + 1 === 1){
            replyCount.textContent = "1 Reply";
        }else{
            replyCount.textContent = (currentReplies + 1) + " Replies";
        }
        replyInput.value = "";
        replyList.scrollTop = replyList.scrollHeight;
    });
}
discussionCards.forEach(setupReplyFunction);

// Share Function - Copies a direct discussion link to the clipboard.
function setupShareButton(card){
    const shareButton = card.querySelector(".share-button");
    const shareIcon = shareButton.querySelector(".interaction-icon");
    const shareText = shareButton.querySelector(".share-text");
    shareButton.addEventListener("click", function(){
        // Generate a unique URL for the selected discussion.
        const cardId = card.getAttribute("id");
        const pageURL = window.location.href.split("#")[0];
        if (cardId.startsWith("discussion-new-") || location.protocol === "file:") {
            shareText.textContent = "Local preview only";
            setTimeout(() => { shareText.textContent = "Share"; }, 2000);
            return;
        }
        const shareURL = pageURL + "#" + cardId;
        // Copy the discussion link and display confirmation feedback.
        (navigator.clipboard ? navigator.clipboard.writeText(shareURL) : Promise.reject()).then(function(){
            shareButton.classList.add("share-active");
            shareIcon.classList.remove("fa-share-nodes");
            shareIcon.classList.add("fa-check");
            shareText.textContent = "Link copied!";
            // Restore the original share button after two seconds.
            setTimeout(function(){
                shareButton.classList.remove("share-active");
                shareIcon.classList.remove("fa-check");
                shareIcon.classList.add("fa-share-nodes");
                shareText.textContent = "Share";
            }, 2000);
        // Display feedback if the link cannot be copied.
        }).catch(function(){
            shareText.textContent = "Copy failed";
            setTimeout(function(){
                shareText.textContent = "Share";
            }, 2000);
        });    
    });
}
discussionCards.forEach(setupShareButton);
// More Options - Manages the dropdown menu for each discussion card.
function setupMoreOptions(card){
    const moreButton = card.querySelector(".card-more-button");
    const moreMenu = card.querySelector(".more-menu");
    if(moreMenu === null){
        return;
    }
    const copyLinkButton = card.querySelector(".copy-link-button");
    const reportButton = card.querySelector(".report-button");
    const reportFeedback = card.querySelector(".report-feedback");
    const shareButton = card.querySelector(".share-button");
    // Close the more options menu and update its accessibility state.
    function closeMoreMenu(){
        moreMenu.classList.add("discussion-hidden");
        moreButton.setAttribute("aria-expanded", "false");
    }
    // Open or close the more options menu when the button is clicked.
    moreButton.addEventListener("click", function(){
        if(moreMenu.classList.contains("discussion-hidden")){
            moreMenu.classList.remove("discussion-hidden");
            moreButton.setAttribute("aria-expanded", "true");
            reportFeedback.textContent = "";
        }else{
            closeMoreMenu();
        }
    });
    // Close the dropdown when the user clicks outside the menu.
    document.addEventListener("click", function(event){
        if(!moreButton.contains(event.target) &&
           !moreMenu.contains(event.target)){
           closeMoreMenu();
        }
    });
    // Reuse the share function to copy the discussion link.
    copyLinkButton.addEventListener("click", function(){
        shareButton.click();
        closeMoreMenu();
    });
    // Display simulated report confirmation feedback.
    reportButton.addEventListener("click", function(){
        reportFeedback.textContent = "Classroom demo. No report was sent.";
    });
    // Close the dropdown using the Escape key and restore keyboard focus.
    document.addEventListener("keydown", function(event){
        if(event.key === "Escape" &&
            !moreMenu.classList.contains("discussion-hidden")){
                closeMoreMenu();
                moreButton.focus();
        }
    });
}
discussionCards.forEach(setupMoreOptions);
// Create Post Modal - Selects the modal controls and form elements.
const createPostButton = document.getElementById("create-post-button");
const createPostOverlay = document.getElementById("create-post-overlay");
const closePostButton = document.getElementById("close-post-button");
const cancelPostButton = document.getElementById("cancel-post-button");
const createPostForm = document.getElementById("create-post-form");
const postCategory = document.getElementById("post-category");
const postTitle = document.getElementById("post-title");
const postMessage = document.getElementById("post-message");
// Open Modal - Displays the create post form and moves keyboard focus to the category field.
function openPostModal(){
    createPostOverlay.classList.remove("discussion-hidden");
    postCategory.focus();
}
// Close Modal - Hides the form and returns focus to the create post button.
function closePostModal(){
    createPostOverlay.classList.add("discussion-hidden");
    createPostButton.focus();
}
// Modal Controls - Opens and closes the dialog using its buttons.
createPostButton.addEventListener("click", function(){
    openPostModal();
});
closePostButton.addEventListener("click", function(){
    closePostModal();
});
cancelPostButton.addEventListener("click", function(){
    closePostModal();
});
// Overlay Interaction - Closes the dialog when the user clicks outside it.
createPostOverlay.addEventListener("click", function(event){
    if(event.target === createPostOverlay){
        closePostModal();
    }
});
// Keyboard Accessibility - Supports the Escape key and keeps keyboard focus within the open dialog.
const publishPostButton =
createPostForm.querySelector(".publish-post-button");
document.addEventListener("keydown", function(event){
    if(!createPostOverlay.classList.contains("discussion-hidden")){
        if(event.key === "Escape"){
             closePostModal();
        }
        if(event.key === "Tab"){
            if(event.shiftKey &&
               document.activeElement === closePostButton){
               event.preventDefault();
               publishPostButton.focus();
            }else if(!event.shiftKey &&
                     document.activeElement === publishPostButton){
                event.preventDefault();
                closePostButton.focus();
            }
        }
    }
});
// Form Validation - Checks the required fields before publishing a discussion.
createPostForm.addEventListener("submit", function(event){
    event.preventDefault();
    const category = postCategory.value;
    const title = postTitle.value.trim();
    const message = postMessage.value.trim();
    // Validate the selected discussion category.
    if(category === ""){
        alert("Please select a category.");
        postCategory.focus();
        return;
    }
    // Validate the discussion title.
    if(title === ""){
        alert("Please enter a post title.");
        postTitle.focus();
        return;
    }
    // Validate the discussion message.
    if(message === ""){
        alert("Please enter your message.");
        postMessage.focus();
        return;
    }
    // Create the new discussion, reset the form and close the modal.
    const session = readSearchSession();
    const post = {id: "discussion-new-" + (session.posts.length + 5), category, title, message, author: getCommentAuthor()};
    session.posts.push(post);
    saveSearchSession(session);
    createDiscussionCard(post);
    createPostForm.reset();
    closePostModal();
    // Clear the search input and return to all discussions.
    searchInput.value = "";
    categoryButtons.forEach(function(button){
        if(button.getAttribute("data-category") === "All Discussions"){
            button.click();
        }
    });
    // Sort discussions by the most recent posting time.
    discussionSort.value = "recent";
    sortDiscussions();
});
// Generate New Discussion - Uses an existing discussion card as a reusable template.
const postTemplate =
    document.getElementById("discussion-01").cloneNode(true);

// Create Discussion Card - Generates a new discussion using the submitted form data.
function createDiscussionCard({id, category, title, message, author}){
    const newCard = postTemplate.cloneNode(true);
    // Assign a unique ID, category, posting time and author information.
    newCard.id = id;
    newCard.querySelector(".reply-panel").id = id + "-replies";
    newCard.setAttribute("data-category", category);
    newCard.setAttribute("data-hours", "0");
    newCard.setAttribute("data-author", "You");
    newCard.querySelector(".card-username").textContent = author;
    newCard.querySelector(".card-time").textContent = "Just now";
    const newAvatar = newCard.querySelector(".card-avatar");
    newAvatar.textContent = author.slice(0, 1);
    newAvatar.classList.add("new-post-avatar");
    newCard.querySelector(".card-category").textContent = category;
    newCard.querySelector(".card-title").textContent = title;
    newCard.querySelector(".card-description").textContent = message;
    newCard.querySelector(".like-count").textContent = "0";
    newCard.querySelector(".reply-count").textContent = "0 Replies";
    newCard.querySelector(".reply-list").textContent = "";
    const firstCard = document.querySelector(".discussion-card");
    noResults.parentElement.insertBefore(newCard, firstCard);
    discussionCards = document.querySelectorAll(".discussion-card");
    setupLikeButton(newCard.querySelector(".like-button"));
    setupSaveButton(newCard.querySelector(".save-button"));
    setupReplyFunction(newCard);
    setupShareButton(newCard);
    setupMoreOptions(newCard);
}
// My Discussions - Displays only the posts created by the current user.
myDiscussionsButton.addEventListener("click", function(){
    selectedCategory = "My Discussions";
    categoryButtons.forEach(function(button){
        button.classList.remove("sidebar-active");
    });
    savedPostsButton.classList.remove("sidebar-active");
    myDiscussionsButton.classList.add("sidebar-active");
    discussionTitle.innerHTML = "My Discussions";
    displayLimit = 4;
    filterDiscussions();
});
// Load More Discussions - Displays two additional matching discussions per click.
loadMoreButton.addEventListener("click", function(){
    const previousVisibleCount = document.querySelectorAll(
        ".discussion-card:not(.discussion-hidden)"
    ).length;   
    displayLimit = displayLimit + 2;
    filterDiscussions();
// Move keyboard focus to the first newly displayed discussion.
   const visibleDiscussions = document.querySelectorAll(
       ".discussion-card:not(.discussion-hidden)"
    );
   const firstNewCard = visibleDiscussions[previousVisibleCount];
   if(firstNewCard){
       const firstNewTitle = firstNewCard.querySelector(".card-title");
       firstNewTitle.setAttribute("tabindex", "-1");
       firstNewTitle.focus();
    }
});

// Featured Post Synchronization
const featuredPost = document.getElementById("discussion-01");
const featuredLike = featuredPost.querySelector(".like-button");
const featuredLikesAtLoad = Number(featuredLike.querySelector(".like-count").textContent);

function restoreFeaturedPost() {
    const state = readFeaturedState();
    const liked = Boolean(state.liked);
    featuredLike.classList.toggle("like-active", liked);
    featuredLike.setAttribute("aria-pressed", String(liked));
    featuredLike.querySelector("i").classList.toggle("fa-solid", liked);
    featuredLike.querySelector("i").classList.toggle("fa-regular", !liked);
    featuredLike.querySelector(".like-count").textContent = featuredLikesAtLoad + Number(liked);
    displayBookmark(featuredPost.querySelector(".save-button"), Boolean(state.saved));

    // Keep the published replies intact when restoring reader replies after Back.
    const list = featuredPost.querySelector(".reply-list");
    list.querySelectorAll(".session-reply").forEach(reply => reply.remove());
    const baseReplies = list.children.length;
    for (const reply of state.replies || []) appendPublishedReply(list, reply);
    const total = list.children.length;
    featuredPost.querySelector(".reply-count").textContent = total + (total === 1 ? " Reply" : " Replies");
    writeFeaturedState({baseLikes: featuredLikesAtLoad, baseReplies});
}

function restoreForumState() {
    restoreFeaturedPost();
    const savedIds = readSearchSession().savedPostIds || [];
    for (const card of discussionCards) {
        if (card !== featuredPost) displayBookmark(card.querySelector(".save-button"), savedIds.includes(card.id));
    }
    filterDiscussions();
}
window.addEventListener("pageshow", restoreForumState);
// Restore published discussions and replies from session storage.
const publishedSession = readSearchSession();
publishedSession.posts.forEach(createDiscussionCard);
for(const reply of publishedSession.replies){
    const card = document.getElementById(reply.postId);
    if(!card){
        continue;
    }
    const list = card.querySelector(".reply-list");
    appendPublishedReply(list, reply);
    card.querySelector(".reply-count").textContent = list.children.length + (list.children.length === 1 ? " Reply" : " Replies");
}
restoreForumState();

// Search Deep Links - Reveals discussions linked from the global search.
function revealLinkedPost(){
    const target = document.getElementById(location.hash.slice(1));
    const post = target?.closest(".discussion-card");
    if(!post){ 
        return;
    }
    if(post.classList.contains("discussion-hidden")){
        searchInput.value = "";
        document.querySelector(
            '.category-button[data-category="All Discussions"]'
        ).click();   
        displayLimit = discussionCards.length;
        filterDiscussions();
    }
 // Expand the reply panel if the search result links directly to it.
    if(target.classList.contains("reply-panel") &&
       target.classList.contains("discussion-hidden")){
        post.querySelector(".reply-button").click();
    }
    target.scrollIntoView();
}
window.addEventListener("hashchange", revealLinkedPost);
revealLinkedPost();


