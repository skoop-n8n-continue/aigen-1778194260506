// Simple script to demonstrate functionality
document.addEventListener('DOMContentLoaded', () => {
    console.log('Hello World App Initialized');

    // Add a subtle animation effect to the greeting
    const greeting = document.getElementById('greeting');
    let scale = 1;
    let growing = true;

    function animate() {
        if (growing) {
            scale += 0.001;
            if (scale > 1.05) growing = false;
        } else {
            scale -= 0.001;
            if (scale < 1) growing = true;
        }
        greeting.style.transform = `scale(${scale})`;
        requestAnimationFrame(animate);
    }

    animate();
});
