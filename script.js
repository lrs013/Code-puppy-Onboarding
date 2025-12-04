/**
 * Data Ventures Finance - Onboarding Interactive Features
 * Modern JavaScript with WCAG 2.2 Level AA Compliance
 * 
 * Features:
 * - Tab navigation with keyboard support
 * - Expandable sections with ARIA attributes
 * - Focus management for accessibility
 * - Event delegation for performance
 */

'use strict';

// =====================================================
// Tab Navigation
// =====================================================

class TabNavigation {
    constructor() {
        this.tabButtons = document.querySelectorAll('.tab-button');
        this.tabPanels = document.querySelectorAll('.tab-content');
        this.init();
    }

    init() {
        // Add click listeners to all tab buttons
        this.tabButtons.forEach(button => {
            button.addEventListener('click', (e) => this.handleTabClick(e));
            button.addEventListener('keydown', (e) => this.handleTabKeydown(e));
        });
    }

    handleTabClick(event) {
        const button = event.currentTarget;
        const tabId = button.getAttribute('data-tab');
        this.switchTab(tabId, button);
    }

    handleTabKeydown(event) {
        const currentButton = event.currentTarget;
        const buttons = Array.from(this.tabButtons);
        const currentIndex = buttons.indexOf(currentButton);

        let targetIndex;

        // Arrow key navigation
        switch(event.key) {
            case 'ArrowLeft':
                event.preventDefault();
                targetIndex = currentIndex > 0 ? currentIndex - 1 : buttons.length - 1;
                buttons[targetIndex].focus();
                buttons[targetIndex].click();
                break;
            case 'ArrowRight':
                event.preventDefault();
                targetIndex = currentIndex < buttons.length - 1 ? currentIndex + 1 : 0;
                buttons[targetIndex].focus();
                buttons[targetIndex].click();
                break;
            case 'Home':
                event.preventDefault();
                buttons[0].focus();
                buttons[0].click();
                break;
            case 'End':
                event.preventDefault();
                buttons[buttons.length - 1].focus();
                buttons[buttons.length - 1].click();
                break;
        }
    }

    switchTab(tabId, button) {
        // Deactivate all tabs
        this.tabButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-selected', 'false');
        });

        this.tabPanels.forEach(panel => {
            panel.classList.remove('active');
            panel.setAttribute('hidden', '');
        });

        // Activate selected tab
        button.classList.add('active');
        button.setAttribute('aria-selected', 'true');

        const panel = document.getElementById(tabId);
        if (panel) {
            panel.classList.add('active');
            panel.removeAttribute('hidden');
        }
    }
}

// =====================================================
// Expandable Sections (Products, Org Chart, etc.)
// =====================================================

class ExpandableSection {
    constructor() {
        this.expandables = document.querySelectorAll('[data-expandable="true"]');
        this.init();
    }

    init() {
        this.expandables.forEach(element => {
            element.addEventListener('click', (e) => this.handleClick(e));
            element.addEventListener('keydown', (e) => this.handleKeydown(e));
        });
    }

    handleClick(event) {
        // Prevent propagation if clicking nested expandable items
        event.stopPropagation();
        const element = event.currentTarget;
        this.toggleExpanded(element);
    }

    handleKeydown(event) {
        const element = event.currentTarget;

        // Support Enter and Space keys
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            event.stopPropagation();
            this.toggleExpanded(element);
        }
    }

    toggleExpanded(element) {
        const isExpanded = element.getAttribute('aria-expanded') === 'true';
        element.setAttribute('aria-expanded', !isExpanded);

        // Update aria-hidden on child content (supports multiple container types)
        const contentContainer = element.querySelector('.product-items, .org-children, .crg-details');
        if (contentContainer) {
            contentContainer.setAttribute('aria-hidden', isExpanded);
            // For CRG items, also toggle display
            if (contentContainer.classList.contains('crg-details')) {
                contentContainer.style.display = isExpanded ? 'none' : 'block';
            }
        }

        // Update toggle icon for CRG items
        const toggleIcon = element.querySelector('.toggle-icon');
        if (toggleIcon) {
            toggleIcon.textContent = isExpanded ? '▼' : '▲';
        }

        // Add/remove expanded class for CSS styling
        element.classList.toggle('expanded', !isExpanded);
    }
}

// =====================================================
// Smooth Scroll for Skip Links
// =====================================================

function initSmoothScroll() {
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(skipLink.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                target.focus();
            }
        });
    }
}

// =====================================================
// Focus Management
// =====================================================

function initFocusManagement() {
    // Make main content focusable for skip link
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        mainContent.setAttribute('tabindex', '-1');
    }
}

// =====================================================
// Keyboard Trap Prevention
// =====================================================

function preventKeyboardTraps() {
    // Ensure all interactive elements are keyboard accessible
    const interactiveElements = document.querySelectorAll(
        'button, [role="button"], [role="tab"], [role="treeitem"]'
    );

    interactiveElements.forEach(element => {
        if (!element.hasAttribute('tabindex')) {
            element.setAttribute('tabindex', '0');
        }
    });
}

// =====================================================
// Search Functionality
// =====================================================

class SearchBox {
    constructor() {
        this.searchBox = document.getElementById('searchBox');
        this.clearButton = document.getElementById('clearSearch');
        this.resultsDiv = document.getElementById('searchResults');
        
        if (!this.searchBox) return;
        
        this.init();
    }

    init() {
        // Search as you type
        this.searchBox.addEventListener('input', (e) => this.handleSearch(e.target.value));
        
        // Clear button
        if (this.clearButton) {
            this.clearButton.addEventListener('click', () => this.clearSearch());
        }

        // Enter key support
        this.searchBox.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.clearSearch();
            }
        });
    }

    handleSearch(query) {
        const trimmedQuery = query.trim().toLowerCase();

        // Show/hide clear button
        if (this.clearButton) {
            this.clearButton.style.display = trimmedQuery ? 'block' : 'none';
        }

        // Clear previous highlights
        this.removeHighlights();

        if (!trimmedQuery) {
            this.resultsDiv.style.display = 'none';
            return;
        }

        // Search through all tab content
        const allContent = document.querySelectorAll('.tab-content');
        let matchCount = 0;
        let matchedTabs = new Set();

        allContent.forEach(tabContent => {
            const walker = document.createTreeWalker(
                tabContent,
                NodeFilter.SHOW_TEXT,
                null,
                false
            );

            let node;
            while (node = walker.nextNode()) {
                const text = node.nodeValue;
                if (text.toLowerCase().includes(trimmedQuery)) {
                    matchCount++;
                    matchedTabs.add(tabContent.id);
                    this.highlightText(node, trimmedQuery);
                }
            }
        });

        // Show results
        this.displayResults(matchCount, matchedTabs);
    }

    highlightText(textNode, query) {
        const text = textNode.nodeValue;
        const parent = textNode.parentNode;
        
        if (parent.classList && parent.classList.contains('search-highlight')) {
            return; // Already highlighted
        }

        const regex = new RegExp(`(${query})`, 'gi');
        const parts = text.split(regex);

        const fragment = document.createDocumentFragment();
        parts.forEach(part => {
            if (part.toLowerCase() === query.toLowerCase()) {
                const mark = document.createElement('mark');
                mark.textContent = part;
                mark.className = 'search-highlight';
                mark.style.backgroundColor = '#FFEB3B';
                mark.style.padding = '2px 4px';
                mark.style.borderRadius = '3px';
                fragment.appendChild(mark);
            } else {
                fragment.appendChild(document.createTextNode(part));
            }
        });

        parent.replaceChild(fragment, textNode);
    }

    removeHighlights() {
        const highlights = document.querySelectorAll('.search-highlight');
        highlights.forEach(mark => {
            const parent = mark.parentNode;
            parent.replaceChild(document.createTextNode(mark.textContent), mark);
            parent.normalize(); // Merge adjacent text nodes
        });
    }

    displayResults(count, matchedTabs) {
        if (count === 0) {
            this.resultsDiv.textContent = 'No results found';
            this.resultsDiv.style.display = 'block';
        } else {
            const tabNames = Array.from(matchedTabs).map(id => {
                return id.charAt(0).toUpperCase() + id.slice(1);
            }).join(', ');
            this.resultsDiv.textContent = `Found ${count} match${count === 1 ? '' : 'es'} in: ${tabNames}`;
            this.resultsDiv.style.display = 'block';
        }
    }

    clearSearch() {
        this.searchBox.value = '';
        this.removeHighlights();
        this.resultsDiv.style.display = 'none';
        if (this.clearButton) {
            this.clearButton.style.display = 'none';
        }
    }
}

// =====================================================
// Back to Top Button
// =====================================================

class BackToTop {
    constructor() {
        this.button = document.getElementById('backToTop');
        if (!this.button) return;
        
        this.init();
    }

    init() {
        // Show/hide on scroll
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Click to scroll to top
        this.button.addEventListener('click', () => this.scrollToTop());

        // Keyboard support
        this.button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.scrollToTop();
            }
        });

        // Hover effect
        this.button.addEventListener('mouseenter', () => {
            this.button.style.transform = 'scale(1.1)';
        });
        this.button.addEventListener('mouseleave', () => {
            this.button.style.transform = 'scale(1)';
        });
    }

    handleScroll() {
        // Show button after scrolling down 300px
        if (window.scrollY > 300) {
            this.button.style.display = 'block';
            // Fade in
            setTimeout(() => {
                this.button.style.opacity = '1';
            }, 10);
        } else {
            this.button.style.opacity = '0';
            setTimeout(() => {
                if (window.scrollY <= 300) {
                    this.button.style.display = 'none';
                }
            }, 300);
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// =====================================================
// Initialize Everything
// =====================================================

function init() {
    // Initialize tab navigation - DISABLED because inline onclick works
    // new TabNavigation();

    // Initialize expandable sections
    new ExpandableSection();

    // Initialize search box
    new SearchBox();

    // Initialize back to top button
    new BackToTop();

    // Initialize smooth scrolling
    initSmoothScroll();

    // Initialize focus management
    initFocusManagement();

    // Prevent keyboard traps
    preventKeyboardTraps();

    console.log('✅ Data Ventures Onboarding initialized with Search & Back to Top!');
}

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}