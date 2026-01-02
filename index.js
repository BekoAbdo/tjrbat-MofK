 let idx = 0;
        const slider = document.getElementById('slider');
        const dots = document.querySelectorAll('.dot');

        function go(n) {
            idx = n;
            // استخدام الطريقة الأكثر أماناً للتوافق
            slider.style.transform = "translateX(-" + (idx * 100) + "%)";
            dots.forEach((d, i) => d.classList.toggle('active', i === idx));
        }

        setInterval(() => {
            idx = (idx + 1) % 3;
            go(idx);
        }, 5000);