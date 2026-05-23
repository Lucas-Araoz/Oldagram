// Get the like icon
const likeIcon = document.querySelector('.action-icons img:first-child');
const likesCountElement = document.querySelector('.likes-count');

// URLs for the heart images
const emptyHeartUrl = 'https://cdn-icons-png.magnific.com/128/1077/1077035.png';
const filledHeartUrl = 'https://cdn-icons-png.magnific.com/128/833/833472.png';

// Track if post is liked
let isLiked = false;
let likesCount = 21492;

// Add click event listener to like icon
likeIcon.addEventListener('click', function() {
    isLiked = !isLiked;
    
    if (isLiked) {
        // Change to filled heart
        likeIcon.src = filledHeartUrl;
        likesCount++;
    } else {
        // Change back to empty heart
        likeIcon.src = emptyHeartUrl;
        likesCount--;
    }
    
    // Update likes count display
    likesCountElement.textContent = likesCount.toLocaleString() + ' likes';
});

// Make the icon clickable by adding cursor style
likeIcon.style.cursor = 'pointer';
