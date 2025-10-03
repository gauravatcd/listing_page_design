// Define the names of the next pages corresponding to the current page index (0-based)
// Index 0 (Master Card) -> Indicator shows "Placement"
// Index 1 (Placement Card) -> Indicator shows "Ranking"
// Index 2 (Ranking Card) -> Indicator shows "" (Hidden)
const pageNames = ["Placement", "Ranking", ""]; 

document.querySelectorAll('.college-card').forEach(card => {
    const cardPages = card.querySelector('.card-pages');
    const dots = card.querySelectorAll('.page-dot');
    const indicator = card.querySelector('.swipe-text-indicator');
    const indicatorText = indicator.querySelector('.indicator-text');
    
    // Function to update both dots and the dynamic text hint
    const updateIndicators = () => {
        const scrollLeft = cardPages.scrollLeft;
        const cardWidth = cardPages.offsetWidth;
        
        // Calculate which page is currently centered/in view
        const activePageIndex = Math.round(scrollLeft / cardWidth); 
        
        // 1. Update Pagination Dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === activePageIndex);
        });
        
        // 2. Update Dynamic Text Indicator
        if (activePageIndex < pageNames.length - 1) { // Check if we are NOT on the last page
            // The indicator should show the name of the NEXT available page
            indicatorText.textContent = pageNames[activePageIndex]; 
            indicator.classList.add('visible');
        } else {
            // Hide indicator when on the last page
            indicator.classList.remove('visible');
        }
    };

    // Add event listener for scroll
    cardPages.addEventListener('scroll', updateIndicators);
    
    // Initial call to set the state correctly on load 
    updateIndicators();
});

// Function to check if a card is completely visible in viewport
function isCardCompletelyVisible(card) {
    const rect = card.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    
    // Check if card is completely within viewport (considering sticky bottom bar ~45px)
    const bottomBarHeight = 50; // Updated to match new bottom bar height
    return (
        rect.top >= 0 &&
        rect.bottom <= (windowHeight - bottomBarHeight)
    );
}

// Function to update sticky bottom bar logo
function updateStickyLogo() {
    const allCards = document.querySelectorAll('.college-card');
    const bottomLogo = document.querySelector('.bottom-logo i');
    
    if (!bottomLogo) return;
    
    // Find the first completely visible card
    let targetCard = null;
    
    for (let card of allCards) {
        if (isCardCompletelyVisible(card)) {
            targetCard = card;
            break;
        }
    }
    
    // If a completely visible card is found, copy its logo
    if (targetCard) {
        const cardLogo = targetCard.querySelector('.college-logo-small i');
        if (cardLogo) {
            // Copy the class names from card logo to bottom logo
            bottomLogo.className = cardLogo.className;
        }
    }
}

// Listen for scroll events on window
window.addEventListener('scroll', updateStickyLogo);

// Listen for resize events (in case viewport changes)
window.addEventListener('resize', updateStickyLogo);

// Initial call to set logo on page load
updateStickyLogo();

// === FILTER PANEL FUNCTIONALITY ===
const filterBtn = document.getElementById('filterBtn');
const filterPanel = document.getElementById('filterPanel');
const filterOverlay = document.getElementById('filterOverlay');
const closeFilter = document.getElementById('closeFilter');
const clearAllBtn = document.getElementById('clearAllBtn');
const applyFilterBtn = document.getElementById('applyFilterBtn');

// Open filter panel
filterBtn.addEventListener('click', () => {
    filterPanel.classList.add('active');
    filterOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
});

// Close filter panel
function closeFilterPanel() {
    filterPanel.classList.remove('active');
    filterOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Restore scroll
}

closeFilter.addEventListener('click', closeFilterPanel);
filterOverlay.addEventListener('click', closeFilterPanel);

// Toggle filter sections (accordion)
document.querySelectorAll('.filter-section-header').forEach(header => {
    header.addEventListener('click', () => {
        const section = header.parentElement;
        section.classList.toggle('collapsed');
    });
});

// Clear all filters
clearAllBtn.addEventListener('click', () => {
    // Clear all checkboxes
    document.querySelectorAll('.filter-panel input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Clear all text inputs
    document.querySelectorAll('.filter-panel input[type="text"], .filter-panel input[type="number"]').forEach(input => {
        input.value = '';
    });
});

// Apply filters
applyFilterBtn.addEventListener('click', () => {
    // Collect all selected filters
    const filters = {
        programType: [],
        courseType: [],
        duration: [],
        stream: [],
        studyAbroad: [],
        collegeType: [],
        entrance: [],
        agency: [],
        approval: [],
        category: [],
        gender: []
    };
    
    // Get all checked checkboxes
    document.querySelectorAll('.filter-panel input[type="checkbox"]:checked').forEach(checkbox => {
        const name = checkbox.getAttribute('name');
        const value = checkbox.value;
        
        if (name === 'program-type') filters.programType.push(value);
        else if (name === 'course-type') filters.courseType.push(value);
        else if (name === 'duration') filters.duration.push(value);
        else if (name === 'stream') filters.stream.push(value);
        else if (name === 'study-abroad') filters.studyAbroad.push(value);
        else if (name === 'college-type') filters.collegeType.push(value);
        else if (name === 'entrance') filters.entrance.push(value);
        else if (name === 'agency') filters.agency.push(value);
        else if (name === 'approval') filters.approval.push(value);
        else if (name === 'category') filters.category.push(value);
        else if (name === 'gender') filters.gender.push(value);
    });
    
    // Log filters (you can implement actual filtering logic here)
    console.log('Applied Filters:', filters);
    
    // Close the panel
    closeFilterPanel();
    
    // You can add your filtering logic here to filter the college cards
});

// Popular tag click functionality
document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', () => {
        const input = tag.closest('.filter-group').querySelector('.filter-input');
        if (input) {
            input.value = tag.textContent;
        }
    });
});

// === SORT PANEL FUNCTIONALITY ===
const sortBtn = document.getElementById('sortBtn');
const sortPanel = document.getElementById('sortPanel');
const sortOverlay = document.getElementById('sortOverlay');
const closeSort = document.getElementById('closeSort');
const clearSortBtn = document.getElementById('clearSortBtn');
const applySortBtn = document.getElementById('applySortBtn');

// Open sort panel
sortBtn.addEventListener('click', () => {
    sortPanel.classList.add('active');
    sortOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
});

// Close sort panel
function closeSortPanel() {
    sortPanel.classList.remove('active');
    sortOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Restore scroll
}

closeSort.addEventListener('click', closeSortPanel);
sortOverlay.addEventListener('click', closeSortPanel);

// Clear sort selection
clearSortBtn.addEventListener('click', () => {
    document.querySelectorAll('.sort-panel input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
});

// Apply sort
applySortBtn.addEventListener('click', () => {
    const selectedSort = document.querySelector('.sort-panel input[type="radio"]:checked');
    
    if (selectedSort) {
        const sortValue = selectedSort.value;
        const sortOrder = selectedSort.getAttribute('data-order');
        
        console.log('Applied Sort:', {
            type: sortValue,
            order: sortOrder
        });
        
        // You can implement actual sorting logic here
        // For example: sortColleges(sortValue, sortOrder);
    }
    
    closeSortPanel();
});