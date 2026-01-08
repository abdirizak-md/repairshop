 // Animate fill + count-up using requestAnimationFrame (smooth)
    document.addEventListener('DOMContentLoaded', () => {
        const fills = Array.from(document.querySelectorAll('.bar-fill'));
        fills.forEach((el, idx) => {
            const target = Math.max(0, Math.min(100, parseInt(el.dataset.value || '0', 10)));
            const percentEl = el.querySelector('.percent');


            // Start from 0
            el.style.width = '0%';
            percentEl.textContent = '0%';

            // Small stagger so they don't all start at once
            const startDelay = 200 + idx * 220; // ms
            const duration = 1400; // ms for width & count

            setTimeout(() => {
                // Animate width (CSS transition handles smooth width change)
                el.style.width = target + '%';

                // Animate number with rAF
                const t0 = performance.now();
                function step(now) {
                    const elapsed = now - t0;
                    const progress = Math.min(1, elapsed / duration);
                    // easeOutCubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.round(eased * target);
                    percentEl.textContent = current + '%';
                    if (progress < 1) {
                        requestAnimationFrame(step);
                    } else {
                        percentEl.textContent = target + '%';
                    }
                }
                requestAnimationFrame(step);
            }, startDelay);

        });
    });



    // frequently asked question script
    const dropdowns = document.querySelectorAll(".dropdown");
    const minus = document.querySelectorAll(".plus-minus");

    dropdowns.forEach(button => {
        button.addEventListener("click", () => {
            const content = button.nextElementSibling;

            // Close all others
            document.querySelectorAll(".dropdown-content").forEach(dc => {
                if (dc !== content) dc.classList.remove("show");
            });
            
            // Toggle current one
            content.classList.toggle("show");
        });
    });
