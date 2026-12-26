(() => {
    const grid = document.getElementById('projectGrid');
    const detail = document.getElementById('projectDetail');
    grid.addEventListener('click', e => {
        const button = e.target.closest('button');
        if (!button) return;
        const card = button.closest('.pj-card');
        const title = card.querySelector('h3').textContent;
        detail.innerHTML = `<div class="pj-wrap"><div class="pj-crumb"><button class="pj-btn">‹ Back</button><span>Projects</span>›<b></b></div>
            <div class="pj-split"><div><h2></h2><p></p><h3>Technologies used</h3><div class="pj-tags"></div></div></div></div>`;
        detail.querySelector('b').textContent = title;
        detail.querySelector('h2').textContent = title;
        detail.querySelector('p').textContent = card.dataset.details;
        detail.querySelector('.pj-tags').append(...card.dataset.tech.split(',').map(t => {
            const tag = document.createElement('span');
            tag.textContent = t.trim();
            return tag;
        }));
        const link = card.querySelector('.pj-live').cloneNode(true);
        link.className = 'pj-btn pj-solid';
        link.textContent = 'Visit live site ↗';
        detail.querySelector('.pj-split > div').append(link);
        detail.querySelector('.pj-split').append(card.querySelector('.pj-shot').cloneNode());
        detail.querySelector('button').onclick = () => detail.close();
        detail.showModal();
    });

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    grid.querySelectorAll('.pj-card').forEach(card => {
        card.addEventListener('pointermove', e => {
            if (e.pointerType !== 'mouse') return;
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform = `perspective(800px) rotateX(${-y * 18}deg) rotateY(${x * 18}deg) scale(1.03)`;
            card.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
            card.style.setProperty('--my', `${(y + 0.5) * 100}%`);
        });
        card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
})();
