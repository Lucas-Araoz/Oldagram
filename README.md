# Oldagram — Vintage Instagram Clone 📸

Oldagram is a responsive web application that replicates the core UI and interactivity of Instagram with a retro aesthetic. Built strictly with vanilla JavaScript (ES6+), this project serves as a showcase for structured data rendering, dynamic state modification, and seamless multi-post layout architecture.


---

## 💎 Key Features & Logical Architecture

Oldagram moves away from rigid HTML layouts to implement an agile, data-driven rendering workflow:

*   **Array of Objects Data Architecture:** All post content—including usernames, avatars, locations, image sources, and live metrics—is centralized inside a structured array of objects. The UI behaves as a direct downstream reflection of this dataset.
*   **Dynamic UI Hydration:** The application utilizes JavaScript loops and template literals to iterate through the dataset, programmatically generating and injecting highly complex, semantic post layouts into the DOM in a single pass.
*   **Interactive Metric Mutations:** Implements event handlers that capture user interactions (such as clicking the heart icon or double-tapping the post image) to precisely target, increment, and re-render the individual post's like counter without affecting the rest of the feed.
*   **Strict Mobile-First Responsiveness:** Engineered with an uncompromising mobile-first mindset, ensuring the image aspect ratios, user headers, and interactive action bars scale beautifully across all screen form factors.

---

## 🛠️ Tech Stack

*   **JavaScript (ES6+)** – Data structures manipulation, modern looping mechanisms, template literals for component generation, and event handling.
*   **Semantic HTML5** – Structured markup optimized for accessible content display and clean separation of layout sections.
*   **Advanced CSS3** – Flexbox layouts, precise margin/padding handling to replicate native mobile app spacing, explicit image sizing controls, and custom web fonts for the vintage branding.

---

## 🧠 Technical Challenges & Key Takeaways

### State Synchronization on Individual Components
The core challenge was ensuring that clicking a specific post's like button updated only that post's specific counter in the underlying data array. Overcoming this required mastering the relationship between the DOM element being clicked and its corresponding index or identifier within the JavaScript array, solidifying my understanding of data tracking before moving on to component-based frameworks.

### Asset Optimization and Layout Preservation
Replicating a photo-centric social media app requires handling varying image dimensions without breaking the UI flow. I implemented strict CSS object-fitting properties (`object-fit: cover`) and fluid containers to guarantee that user-generated images look crisp and perfectly framed across both desktop monitors and mobile devices.
