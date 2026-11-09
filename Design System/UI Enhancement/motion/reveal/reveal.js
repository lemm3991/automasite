/* Original local helper. No initialization occurs on script load. */
(function (global) {
  'use strict';
  const instances = new WeakMap();
  function init(root, options = {}) {
    if (!root || !root.matches('.ue-scope')) throw new Error('Explicit .ue-scope required.');
    const { once = true, threshold = .08, reducedMotion = false } = options;
    if (typeof once !== 'boolean' || typeof reducedMotion !== 'boolean' ||
        !Number.isFinite(threshold) || threshold < 0 || threshold > 1) {
      throw new Error('Invalid once, threshold or reducedMotion option.');
    }
    // Call the returned dispose function before changing options.
    if (instances.has(root)) return instances.get(root);
    const media = global.matchMedia('(prefers-reduced-motion: reduce)');
    const targets = [...root.querySelectorAll('[data-ue-reveal]')];
    const animations = new Set(), visited = new WeakSet();
    let observer, destroyed = false;
    const style = global.getComputedStyle(root);
    const ms = (name, fallback) => {
      const value = style.getPropertyValue(name).trim(), number = parseFloat(value);
      return Number.isFinite(number) ? number * (value.endsWith('ms') ? 1 : 1000) : fallback;
    };
    const duration = Math.min(800, Math.max(0, ms('--ue-duration-reveal', 560)));
    const step = Math.min(80, Math.max(0, ms('--ue-stagger-step', 60)));
    const cap = Math.min(240, Math.max(0, ms('--ue-stagger-cap', 240)));
    const ease = style.getPropertyValue('--ue-ease-out').trim() || 'ease-out';
    const distance = style.getPropertyValue('--ue-distance-reveal').trim() || '12px';
    const rawOpacity = parseFloat(style.getPropertyValue('--ue-opacity-enter'));
    const opacity = Number.isFinite(rawOpacity) ? Math.max(.35, Math.min(1, rawOpacity)) : .35;
    function show(element) {
      if (destroyed || reducedMotion || media.matches || visited.has(element) ||
          typeof element.animate !== 'function') return;
      visited.add(element);
      if (element.contains(root.ownerDocument.activeElement)) return;
      const rawOrder = Number(element.dataset.ueOrder || 0);
      const order = Number.isFinite(rawOrder) ? Math.max(0, rawOrder) : 0;
      for (const animation of animations) {
        if (animation.effect?.target === element) animation.cancel();
      }
      const frames = element.dataset.ueReveal === 'fade'
        ? [{ opacity }, { opacity: 1 }]
        : [{ opacity, transform: 'translateY(' + distance + ')' }, { opacity: 1, transform: 'translateY(0)' }];
      try {
        const animation = element.animate(frames, {
          duration, delay: Math.min(cap, order * step), easing: ease, fill: 'none'
        });
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
      } catch (_) { /* Keep the static content visible when animation is unavailable. */ }
    }
    function stop() {
      observer?.disconnect();
      for (const animation of animations) animation.cancel();
      animations.clear();
    }
    const change = () => { if (media.matches) stop(); };
    if (!reducedMotion && !media.matches && 'IntersectionObserver' in global) {
      try {
        observer = new global.IntersectionObserver(entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              if (once) observer.unobserve(entry.target);
              show(entry.target);
            } else if (!once) visited.delete(entry.target);
          }
        }, { threshold });
        targets.forEach(element => observer.observe(element));
      } catch (_) { stop(); }
    }
    const focus = event => {
      for (const target of targets) if (target.contains(event.target)) {
        observer?.unobserve(target);
        visited.add(target);
        for (const animation of animations) if (animation.effect?.target === target) animation.cancel();
      }
    };
    root.addEventListener('focusin', focus);
    media.addEventListener('change', change);
    const dispose = () => {
      destroyed = true;
      stop();
      root.removeEventListener('focusin', focus);
      media.removeEventListener('change', change);
      instances.delete(root);
    };
    instances.set(root, dispose);
    return dispose;
  }
  global.UIEnhancement = Object.freeze({ init });
})(window);
