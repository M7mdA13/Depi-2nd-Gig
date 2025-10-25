document.addEventListener('DOMContentLoaded', () => {

    // ======== THEME TOGGLE (Dark/Light Mode) ========
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        // Toggle the .dark-mode class on the body
        document.body.classList.toggle('dark-mode');
        
        // Update the icon
        const isDarkMode = document.body.classList.contains('dark-mode');
        if (isDarkMode) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });


    // ======== PROJECT SHOWCASE TABS (UPDATED) ========
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.project-tab-content');
    const descContents = document.querySelectorAll('.desc-tab-content'); // Get description blocks

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.target; // e.g., "#project-islami"
            const targetContent = document.querySelector(targetId);

            // Create target ID for description, e.g., "#desc-project-islami"
            const descTargetId = '#desc-' + targetId.substring(1); 
            const targetDescContent = document.querySelector(descTargetId);

            // Remove 'active' from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Remove 'active' from all phone-screen contents
            tabContents.forEach(content => content.classList.remove('active'));

            // Remove 'active' from all description contents
            descContents.forEach(content => content.classList.remove('active'));

            // Add 'active' to the clicked button
            button.classList.add('active');
            // Add 'active' to the target phone-screen content
            targetContent.classList.add('active');
            // Add 'active' to the target description content
            targetDescContent.classList.add('active');
        });
    });

});