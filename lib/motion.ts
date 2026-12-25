import gsap from 'gsap';

/* Promote the title line to a compositor layer only while its entrance
   tween is actually running, instead of paying for a permanent layer. */
export const tweenWillChange = {
  onStart(this: gsap.core.Tween) {
    gsap.set(this.targets(), { willChange: 'transform' });
  },
  onComplete(this: gsap.core.Tween) {
    gsap.set(this.targets(), { willChange: 'auto' });
  },
};
