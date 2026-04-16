// document.addEventListener("DOMContentLoaded", () => {
//   // 1. Grab the element using the strict HNG data-testid
//   const timeElement = document.querySelector('[data-testid="test-user-time"]');

//   // 2. The Time Machine Function
//   const updateTime = () => {
//     if (!timeElement) return; // Safety check

//     // Date.now() grabs the exact milliseconds since Jan 1, 1970
//     timeElement.textContent = Date.now();
//   };

//   // 3. Initial render (Run immediately so there is no 1-second delay/blank space)
//   updateTime();

//   // 4. The Ticker (Update every 500 milliseconds as recommended by HNG)
//   setInterval(updateTime, 500);
// });

document.addEventListener("DOMContentLoaded", () => {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');

  // 1. The Visible Light Spectrum (Adjusted for WCAG contrast)
  const rainbowColors = [
    "#dc2626", // Red
    "#ea580c", // Orange
    "#d97706", // Dark Yellow/Gold (Pure yellow is unreadable)
    "#16a34a", // Green
    "#2563eb", // Blue
    "#4f46e5", // Indigo
    "#7c3aed", // Violet
  ];

  let colorIndex = 0; // Keeps track of which color we are on

  const updateTime = () => {
    if (!timeElement) return;

    // Update the Epoch time
    timeElement.textContent = Date.now();

    // 2. Apply the current color
    timeElement.style.color = rainbowColors[colorIndex];

    // 3. Move to the next color!
    // The modulo (%) operator ensures that when colorIndex hits 7, it wraps back to 0
    colorIndex = (colorIndex + 1) % rainbowColors.length;
  }

  // Initial render
  updateTime();

  // 4. Update every 100ms (10 times a second - fast, fun, but safe!)
  setInterval(updateTime, 400);
});

