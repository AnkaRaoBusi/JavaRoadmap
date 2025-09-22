document.addEventListener('DOMContentLoaded', () => {
    const javaButton = document.getElementById('java-button');
    const roadmapMain = document.querySelector('.roadmap-main');
    const topicsContainer = document.getElementById('topics-container');
    const topicsList = document.getElementById('topics-list');
    const topicTitle = document.getElementById('topic-title');
    const chapterCards = document.querySelectorAll('.chapter-card');
    const chaptersContainer = document.getElementById('chapters-container');

    let currentTimeout;

    // Function to populate and display topics
    const showTopics = (card) => {
        const topics = card.getAttribute('data-topics').split(', ');
        const chapterName = card.textContent.trim();
        const cardColor = card.getAttribute('data-color');
        
        // Dynamically position the topics container
        const cardRect = card.getBoundingClientRect();
        const chaptersRect = chaptersContainer.getBoundingClientRect();
        const topPosition = cardRect.top - chaptersRect.top;
        topicsContainer.style.top = `${topPosition}px`;
        
        // Update the topic title and container colors
        topicTitle.textContent = chapterName;
        topicsContainer.style.backgroundColor = cardColor;
        topicTitle.style.borderBottomColor = cardColor;
        
        // Clear previous topics and populate with new ones
        topicsList.innerHTML = '';
        topics.forEach((topic, index) => {
            const topicCard = document.createElement('div');
            topicCard.className = 'topics-item-card';
            topicCard.textContent = topic;
            topicCard.style.animationDelay = `${index * 0.05}s`;
            topicsList.appendChild(topicCard);
        });

        topicsContainer.classList.add('visible');
    };

    // Hide the topics container with a delay
    const hideTopics = () => {
        currentTimeout = setTimeout(() => {
            topicsContainer.classList.remove('visible');
        }, 300);
    };

    // Show the roadmap on button click
    javaButton.addEventListener('click', () => {
        javaButton.style.display = 'none';
        roadmapMain.classList.add('visible');
    });

    // Handle hover events on chapter cards
    chapterCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            clearTimeout(currentTimeout);
            showTopics(card);
        });

        card.addEventListener('mouseleave', () => {
            hideTopics();
        });
    });

    // Prevent topics from hiding when the cursor moves onto the topics container itself
    topicsContainer.addEventListener('mouseenter', () => {
        clearTimeout(currentTimeout);
    });

    topicsContainer.addEventListener('mouseleave', () => {
        hideTopics();
    });
});