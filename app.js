// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links and content sections
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');
    
    // Function to show a specific section
    function showSection(targetSectionId) {
        // Hide all sections
        contentSections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Remove active class from all nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Show the target section
        const targetSection = document.getElementById(targetSectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Add active class to the clicked nav link
        const activeNavLink = document.querySelector(`[data-section="${targetSectionId}"]`);
        if (activeNavLink) {
            activeNavLink.classList.add('active');
        }
    }
    
    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target section from data attribute
            const targetSection = this.getAttribute('data-section');
            
            if (targetSection) {
                showSection(targetSection);
                
                // Update URL hash without scrolling
                history.pushState(null, null, `#${targetSection}`);
            }
        });
    });
    
    // Handle initial page load with hash
    function handleInitialHash() {
        const hash = window.location.hash.replace('#', '');
        
        // If there's a hash and it corresponds to a valid section, show it
        if (hash && document.getElementById(hash)) {
            showSection(hash);
        } else {
            // Default to 'instalassion' section if no valid hash
            showSection('instalassion');
        }
    }
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function() {
        handleInitialHash();
    });
    
    // Handle initial page load
    handleInitialHash();
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Don't interfere if user is typing in an input field
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            return;
        }
        
        const currentActiveLink = document.querySelector('.nav-link.active');
        const allNavLinks = Array.from(navLinks);
        const currentIndex = allNavLinks.indexOf(currentActiveLink);
        
        let nextIndex = -1;
        
        // Navigate with arrow keys
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            nextIndex = (currentIndex + 1) % allNavLinks.length;
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            nextIndex = currentIndex > 0 ? currentIndex - 1 : allNavLinks.length - 1;
        }
        
        // Navigate with number keys
        if (e.key >= '1' && e.key <= '3') {
            e.preventDefault();
            nextIndex = parseInt(e.key) - 1;
        }
        
        // Activate the next navigation item
        if (nextIndex >= 0 && nextIndex < allNavLinks.length) {
            const nextLink = allNavLinks[nextIndex];
            const targetSection = nextLink.getAttribute('data-section');
            if (targetSection) {
                showSection(targetSection);
                history.pushState(null, null, `#${targetSection}`);
            }
        }
    });
    
    // Add smooth scroll behavior for any internal links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            const targetId = href.replace('#', '');
            
            // Only handle if it's not already handled by nav links
            if (!this.classList.contains('nav-link') && document.getElementById(targetId)) {
                e.preventDefault();
                showSection(targetId);
                history.pushState(null, null, href);
            }
        });
    });
    
    // Add a fun easter egg - Venetian greeting on console
    console.log('%cCiao belo! 🇮🇹', 'font-size: 20px; color: #21808D; font-weight: bold;');
    console.log('%cBenvenuto nella console de ET Legacy!', 'font-size: 14px; color: #626C71;');
    console.log('%cOstrega, se te piasi smanettare, bravo ti! Ma no romper niente eh! 😄', 'font-size: 12px; color: #626C71;');
    
    // Add some helpful debugging
    window.ETLegacyGuide = {
        showSection: showSection,
        getCurrentSection: () => {
            const activeSection = document.querySelector('.content-section.active');
            return activeSection ? activeSection.id : null;
        },
        navigateToSection: (sectionId) => {
            if (document.getElementById(sectionId)) {
                showSection(sectionId);
                history.pushState(null, null, `#${sectionId}`);
                return true;
            }
            return false;
        }
    };
});