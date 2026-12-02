document.addEventListener("DOMContentLoaded", () => {
    
    // 1. HOME PAGE: Animated Typing Text
    const typingElement = document.getElementById("typing-text");
    if (typingElement) {
        const phrase = "Discover galaxies, stars, and the science of spaceflight...";
        let index = 0;

        function typeWriter() {
            if (index < phrase.length) {
                typingElement.textContent += phrase.charAt(index);
                index++;
                setTimeout(typeWriter, 60);
            }
        }
        typeWriter();
    }

    // 2. ABOUT PAGE: Floating/Bouncing Badge Animation
    const badge = document.getElementById("planet-badge");
    if (badge) {
        let angle = 0;
        function floatBadge() {
            angle += 0.05;
            const yOffset = Math.sin(angle) * 8;
            badge.style.transform = `translateY(${yOffset}px)`;
            requestAnimationFrame(floatBadge);
        }
        floatBadge();
    }

    // 3. MEDIA PAGE: HTML5 Canvas Orbital Simulation
    const canvas = document.getElementById("spaceCanvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        const speedBtn = document.getElementById("speedBtn");

        let orbitAngle = 0;
        let orbitSpeed = 0.02;

        // Generate static background stars
        const stars = Array.from({ length: 60 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.5
        }));

        speedBtn.addEventListener("click", () => {
            orbitSpeed = orbitSpeed === 0.02 ? 0.08 : 0.02;
        });

        function drawSpace() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw stars
            ctx.fillStyle = "#ffffff";
            stars.forEach(star => {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fill();
            });

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;

            // Draw orbit ring
            ctx.strokeStyle = "rgba(100, 255, 218, 0.25)";
            ctx.beginPath();
            ctx.arc(centerX, centerY, 90, 0, Math.PI * 2);
            ctx.stroke();

            // Draw central planet
            ctx.fillStyle = "#3b82f6";
            ctx.beginPath();
            ctx.arc(centerX, centerY, 35, 0, Math.PI * 2);
            ctx.fill();

            // Calculate orbiting satellite position
            const satX = centerX + Math.cos(orbitAngle) * 90;
            const satY = centerY + Math.sin(orbitAngle) * 90;

            // Draw orbiting satellite
            ctx.fillStyle = "#64ffda";
            ctx.beginPath();
            ctx.arc(satX, satY, 8, 0, Math.PI * 2);
            ctx.fill();

            orbitAngle += orbitSpeed;
            requestAnimationFrame(drawSpace);
        }

        drawSpace();
    }
});
