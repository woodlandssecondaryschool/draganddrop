const dragItem = document.getElementById('dragItem');
const myButton = document.getElementById('myButton');
const messageDisplay = document.getElementById('message');

// Button Logic
myButton.addEventListener('click', () => {
    messageDisplay.textContent = "Script is active!";
    messageDisplay.style.color = "green";
});

let isDragging = false;
let offsetX, offsetY;

// Helper function to get coordinates regardless of Mouse or Touch
function getCoords(e) {
    return e.touches ? e.touches[0] : e;
}

// Start Dragging (Mousedown or Touchstart)
function startDrag(e) {
    isDragging = true;
    const coords = getCoords(e);
    offsetX = coords.clientX - dragItem.offsetLeft;
    offsetY = coords.clientY - dragItem.offsetTop;
    dragItem.style.opacity = "0.7";
}

// Moving (Mousemove or Touchmove)
function moveItem(e) {
    if (!isDragging) return;
    
    // Prevent the tablet from scrolling while dragging
    if (e.type === 'touchmove') e.preventDefault();

    const coords = getCoords(e);
    dragItem.style.left = (coords.clientX - offsetX) + 'px';
    dragItem.style.top = (coords.clientY - offsetY) + 'px';
}

// Stop Dragging (Mouseup or Touchend)
function stopDrag() {
    isDragging = false;
    dragItem.style.opacity = "1";
}

// Event Listeners for Mouse
dragItem.addEventListener('mousedown', startDrag);
document.addEventListener('mousemove', moveItem);
document.addEventListener('mouseup', stopDrag);

// Event Listeners for iPad / Touch
dragItem.addEventListener('touchstart', startDrag, { passive: false });
document.addEventListener('touchmove', moveItem, { passive: false });
document.addEventListener('touchend', stopDrag);