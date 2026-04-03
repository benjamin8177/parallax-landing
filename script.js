const bg = document.getElementById('bg');
const mountain = document.getElementById('mountain');
const text = document.getElementById('text');
const trees = document.getElementById('trees');

window.addEventListener('scroll', () => {
    let value = window.scrollY;
    
    // Different speeds for different layers
    bg.style.top = value * 0.5 + 'px';
    mountain.style.top = value * 0.15 + 'px';
    trees.style.top = value * 0 + 'px'; // stays at front
    text.style.marginTop = value * 1.5 + 'px';
});
