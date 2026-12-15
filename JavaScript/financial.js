
//DOM Elements 
const searchInput = document.querySelector("#resource_search");
const resourceCards = document.querySelectorAll(".resource-card");
const searchForm = document.querySelector(".filter-search");
const typeFilter = document.querySelector("#filter_type");
const institutionFilter = document.querySelector("#filter_institution");
const loadMoreButton = document.querySelector("#load-more-resources");
const loadMoreContainer = document.querySelector(".load-more-container");
const noResources = document.querySelector("#no-resources");
const resultsStatus = document.querySelector("#results-status");

//Resource Display Settings 
let visibleLimit = 4;
//Filter Resources
function filterResources(){
    let searchValue = searchInput.value.toLowerCase().trim();
    let selectedType = typeFilter.value;
    let selectedInstitution = institutionFilter.value;
    let matchCount = 0;
    resourceCards.forEach(function(card) {
        let cardContent = card.textContent.toLowerCase();
        let cardType = card.getAttribute("data-resource-type");
        let cardInstitution = card.getAttribute("data-institution");
        let matchesSearch = cardContent.includes(searchValue);
        let matchesType = selectedType === "" || cardType === selectedType;
        let matchesInstitution = selectedInstitution === "" || cardInstitution === selectedInstitution;
        if (matchesSearch && matchesType && matchesInstitution){
            matchCount = matchCount + 1;
            if (matchCount <= visibleLimit){
                card.classList.remove("resource-hidden");
            } else {
                card.classList.add("resource-hidden");
            }
        } else {
            card.classList.add("resource-hidden");
        }
    });
// Controls the visibility of the Load More Resources button.
    if (matchCount > visibleLimit){
        loadMoreContainer.classList.remove("resource-hidden");
    } else {
        loadMoreContainer.classList.add("resource-hidden");

    }
// Displays feedback when no resources match the selected filters.
    if (matchCount === 0){
        noResources.classList.remove("resource-hidden");
    } else {
        noResources.classList.add("resource-hidden");
    }
// Updates the results status
    let visibleCount = Math.min(matchCount, visibleLimit);
    if (matchCount === 0){
        resultsStatus.textContent = "Showing 0 resources. No matching resources found.";
    } else if (matchCount === 1){ 
        resultsStatus.textContent = "Showing 1 of 1 resource.";
    } else {
        resultsStatus.textContent = "Showing " + visibleCount + " of " + matchCount + " resources.";
    }
}

//Search Event 
searchInput.addEventListener("input", function(){
    visibleLimit = 4;
    filterResources();
});

//Resource Type Filter - Updates resources according to the selected category.
typeFilter.addEventListener("change", function(){
    visibleLimit = 4;
    filterResources();
});

// Institution Filter - Updates resources according to the selected institution or organization.
institutionFilter.addEventListener("change", function(){
    visibleLimit = 4;
    filterResources();
});

// Form Submission - Prevents the search form from reloading the page.
searchForm.addEventListener("submit", function(event){
    event.preventDefault();
});

// Load More Resources - Displays two additional matching resources.
loadMoreButton.addEventListener("click", function(){
    let previousLimit = visibleLimit;
    visibleLimit = visibleLimit + 2;
    filterResources();
    let visibleLinks = document.querySelectorAll(
        ".resource-card:not(.resource-hidden) .btn"
    );
    if (visibleLinks.length > previousLimit){
        visibleLinks[previousLimit].focus();
    }
});
// Initial Display - Applies the default resource display settings.
filterResources();

function revealLinkedResource() {
    const target = document.getElementById(location.hash.slice(1));
    const card = target?.closest(".resource-card");
    if (!card || !card.classList.contains("resource-hidden")) return;
    searchInput.value = typeFilter.value = institutionFilter.value = "";
    visibleLimit = resourceCards.length;
    filterResources();
    target.scrollIntoView();
}
window.addEventListener("hashchange", revealLinkedResource);
revealLinkedResource();
