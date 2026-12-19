'use client';
import "./Component.module.css";
import { useEffect, useRef, useState } from 'react';
import type { TiltedCardLayerProps, TiltedCardProps } from '../types';
import type { CSSProperties, PointerEvent as ReactPointerEvent, KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent } from 'react';
const FLIP_THRESHOLD = 6;

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

const parseColor = (value: string): number[] | null => {
  const text = String(value || '').trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    const digits = hex[1];
    if (!digits) return null;
    const full = digits.length === 3 ? digits.replace(/./g, digit => digit + digit) : digits;
    return [0, 2, 4].map(index => parseInt(full.slice(index, index + 2), 16));
  }
  const rgb = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(text);
  if (rgb) {
    const channels = [rgb[1], rgb[2], rgb[3]];
    return channels.map(channel => clamp(Math.round(parseFloat(channel ?? '0')), 0, 255));
  }
  return null;
};

const toLength = (value: string | number): string => (typeof value === 'number' ? `${value}px` : value);

const smoother = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

interface TiltState {
  rx: number; vrx: number;
  ry: number; vry: number;
  lift: number; vlift: number;
  ty: number; vty: number;
  flip: number; vflip: number;
  press: number; vpress: number;
  tip: number; vtip: number;
  shown: number; vshown: number;
  tx: number; tyy: number;
}
const step = (state: TiltState, key: 'rx' | 'ry' | 'lift' | 'ty' | 'flip' | 'press' | 'shown' | 'tip', target: number, omega: number, zeta: number, dt: number): boolean => {
  const velocityKey =
    key === 'rx' ? 'vrx' : key === 'ry' ? 'vry' : key === 'lift' ? 'vlift' :
    key === 'ty' ? 'vty' : key === 'flip' ? 'vflip' : key === 'press' ? 'vpress' :
    key === 'shown' ? 'vshown' : 'vtip';
  const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
  const h = dt / steps;
  for (let index = 0; index < steps; index++) {
    if (velocityKey === 'vrx') state.vrx += (omega * omega * (target - state.rx) - 2 * zeta * omega * state.vrx) * h;
    if (velocityKey === 'vry') state.vry += (omega * omega * (target - state.ry) - 2 * zeta * omega * state.vry) * h;
    if (velocityKey === 'vlift') state.vlift += (omega * omega * (target - state.lift) - 2 * zeta * omega * state.vlift) * h;
    if (velocityKey === 'vty') state.vty += (omega * omega * (target - state.ty) - 2 * zeta * omega * state.vty) * h;
    if (velocityKey === 'vflip') state.vflip += (omega * omega * (target - state.flip) - 2 * zeta * omega * state.vflip) * h;
    if (velocityKey === 'vpress') state.vpress += (omega * omega * (target - state.press) - 2 * zeta * omega * state.vpress) * h;
    if (velocityKey === 'vshown') state.vshown += (omega * omega * (target - state.shown) - 2 * zeta * omega * state.vshown) * h;
    if (velocityKey === 'vtip') state.vtip += (omega * omega * (target - state.tip) - 2 * zeta * omega * state.vtip) * h;

    if (velocityKey === 'vrx') state.rx += state.vrx * h;
    if (velocityKey === 'vry') state.ry += state.vry * h;
    if (velocityKey === 'vlift') state.lift += state.vlift * h;
    if (velocityKey === 'vty') state.ty += state.vty * h;
    if (velocityKey === 'vflip') state.flip += state.vflip * h;
    if (velocityKey === 'vpress') state.press += state.vpress * h;
    if (velocityKey === 'vshown') state.shown += state.vshown * h;
    if (velocityKey === 'vtip') state.tip += state.vtip * h;
  }
  const velocity =
    velocityKey === 'vrx' ? state.vrx : velocityKey === 'vry' ? state.vry :
    velocityKey === 'vlift' ? state.vlift : velocityKey === 'vty' ? state.vty :
    velocityKey === 'vflip' ? state.vflip : velocityKey === 'vpress' ? state.vpress :
    velocityKey === 'vshown' ? state.vshown : state.vtip;
  const value = state[key];
  const settled = Math.abs(target - value) < 0.001 && Math.abs(velocity) < 0.01;
  if (settled) {
    state[key] = target;
    if (velocityKey === 'vrx') state.vrx = 0;
    if (velocityKey === 'vry') state.vry = 0;
    if (velocityKey === 'vlift') state.vlift = 0;
    if (velocityKey === 'vty') state.vty = 0;
    if (velocityKey === 'vflip') state.vflip = 0;
    if (velocityKey === 'vpress') state.vpress = 0;
    if (velocityKey === 'vshown') state.vshown = 0;
    if (velocityKey === 'vtip') state.vtip = 0;
  }
  return !settled;
};

export const TiltedCardLayer = ({ depth = 20, className = '', style, children }: TiltedCardLayerProps) => {
  const layerStyle: CSSProperties & Record<'--tc-depth', number> = { '--tc-depth': depth, ...style };
  return (
  <div className={`rb-tilted-card-tilted-card__layer ${className}`.trim()} style={layerStyle}>
    {children}
  </div>
  );
};

const TiltedCard = ({
  imageSrc,
  altText = 'Tilted card image',
  captionText = '',
  containerHeight = '300px',
  containerWidth = '100%',
  imageHeight = '300px',
  imageWidth = '300px',
  scaleOnHover = 1.05,
  rotateAmplitude = 12,
  showTooltip = true,
  overlayContent = null,
  displayOverlayContent = false,
  overlayDepth = 30,
  children,
  backContent = null,
  flipOnClick = true,
  flipped,
  onFlip,
  radius = 15,
  perspective = 800,
  smoothness = 0.6,
  glare = 0.5,
  glareColor = '#ffffff',
  shadow = 0.5,
  parallax = 1,
  axis = 'both',
  reverse = false,
  trackWindow = false,
  floating = false,
  gyroscope = true,
  intro = true,
  introDelay = 0,
  onClick,
  className = '',
  style
}: TiltedCardProps) => {
  const figureRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLElement>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const flipRef = useRef<(() => boolean) | null>(null);
  const [innerFlipped, setInnerFlipped] = useState(false);
  const controlled = typeof flipped === 'boolean';
  const isFlipped = Boolean(backContent) && (controlled ? flipped : innerFlipped);

  const settings = {
    amplitude: clamp(rotateAmplitude, 0, 60),
    scale: Math.max(0.5, scaleOnHover),
    smoothness: clamp(smoothness, 0, 1),
    glare: clamp(glare, 0, 1),
    shadow: clamp(shadow, 0, 1),
    parallax: Math.max(0, parallax),
    axis,
    reverse,
    trackWindow,
    floating,
    gyroscope,
    intro,
    introDelay: Math.max(0, introDelay),
    flippable: Boolean(backContent) && flipOnClick,
    interactive: (Boolean(backContent) && flipOnClick) || Boolean(onClick),
    flipped: isFlipped,
    tooltip: showTooltip && Boolean(captionText)
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    wakeRef.current?.();
  });

  useEffect(() => {
    const figure = figureRef.current;
    const body = bodyRef.current;
    if (!figure || !body) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const state: TiltState = {
      rx: 0,
      vrx: 0,
      ry: 0,
      vry: 0,
      lift: 0,
      vlift: 0,
      ty: 0,
      vty: 0,
      flip: 0,
      vflip: 0,
      press: 0,
      vpress: 0,
      tip: 0,
      vtip: 0,
      shown: 0,
      vshown: 0,
      tx: 0,
      tyy: 0
    };
    const pointer = { nx: 0, ny: 0, x: 0, y: 0, inside: false, mouse: false, seen: false, vx: 0, last: 0 };
    const press = { active: false, x: 0, y: 0, moved: false };
    const tilt = { gamma: 0, beta: 0, baseGamma: 0, baseBeta: 0, calibrated: false, live: false, asked: false };
    let opacity = 1;
    let entered = true;
    let introAt = -1;
    let time = Math.random() * 10;
    let focused = false;
    let raf = 0;
    let last = 0;
    let visible = true;

    if (settingsRef.current.intro && !reduced) {
      entered = false;
      opacity = 0;
      state.rx = 16;
      state.ty = 22;
      body.style.opacity = '0';
    }

    const frame = (now: number): void => {
      raf = 0;
      const s = settingsRef.current;
      const dt = clamp((now - last) / 1000 || 0, 0, 0.05);
      last = Math.max(last, now);
      time += dt;
      let busy = false;

      const amplitude = s.amplitude * (reduced ? 0.3 : 1);
      const hovering = pointer.inside && pointer.mouse;
      const touching = press.active && !pointer.mouse;
      const following = hovering || touching || (s.trackWindow && pointer.seen && !coarse);
      let inputX = 0;
      let inputY = 0;
      if (following) {
        inputX = pointer.nx;
        inputY = pointer.ny;
      } else if (tilt.live && s.gyroscope) {
        inputX = clamp((tilt.gamma - tilt.baseGamma) / 22, -1, 1);
        inputY = clamp((tilt.beta - tilt.baseBeta) / 22, -1, 1);
        tilt.baseGamma += (tilt.gamma - tilt.baseGamma) * (1 - Math.exp(-dt / 4));
        tilt.baseBeta += (tilt.beta - tilt.baseBeta) * (1 - Math.exp(-dt / 4));
        busy = true;
      } else if (s.floating && !reduced && visible) {
        inputX = 0.32 * Math.sin(time * 0.62) + 0.12 * Math.sin(time * 1.31 + 0.7);
        inputY = 0.26 * Math.sin(time * 0.83 + 1.9) + 0.1 * Math.sin(time * 1.57);
        busy = true;
      }
      if (s.axis === 'horizontal') inputY = 0;
      if (s.axis === 'vertical') inputX = 0;
      const sign = s.reverse ? -1 : 1;

      const omega = 20 * Math.pow(0.2, s.smoothness);
      const zeta = 1 - 0.3 * s.smoothness;
      const lifted = hovering || touching || focused ? 1 : 0;

      if (!entered && introAt >= 0 && now >= introAt) entered = true;
      const settle = entered || !s.intro || reduced;
      busy = step(state, 'rx', settle ? -inputY * amplitude * sign : state.rx, omega, zeta, dt) || busy;
      busy = step(state, 'ry', settle ? inputX * amplitude * sign : state.ry, omega, zeta, dt) || busy;
      busy =
        step(
          state,
          'ty',
          settle ? (s.floating && !following && !reduced ? -4 * Math.sin(time * 0.9) : 0) : state.ty,
          omega * 0.8,
          0.9,
          dt
        ) || busy;
      busy = step(state, 'lift', lifted, omega, Math.max(zeta, 0.85), dt) || busy;
      busy = step(state, 'flip', s.flipped ? 180 : 0, reduced ? 18 : 9.5, 0.72, dt) || busy;
      busy = step(state, 'press', press.active && !press.moved && s.interactive ? 1 : 0, 26, 0.8, dt) || busy;
      if (settle && opacity < 1) {
        opacity = Math.min(1, opacity + dt / 0.45);
        busy = true;
      }

      const active = lifted > 0 || state.lift > 0.01;
      if (active !== figure.hasAttribute('data-active')) figure.toggleAttribute('data-active', active);
      const scale = 1 + (s.scale - 1) * state.lift - 0.02 * state.press;
      const rx = state.rx;
      const ry = state.ry;
      const radiansX = (rx * Math.PI) / 180;
      const radiansY = (ry * Math.PI) / 180;
      body.style.transform = `translate3d(0, ${state.ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(3)}deg) rotateY(${(ry + state.flip).toFixed(3)}deg) scale(${scale.toFixed(4)})`;
      body.style.opacity = opacity < 1 ? smoother(opacity).toFixed(3) : '';
      body.style.setProperty('--tc-px', (Math.sin(radiansY) * s.parallax).toFixed(4));
      body.style.setProperty('--tc-py', (-Math.sin(radiansX) * s.parallax).toFixed(4));
      const reach = Math.max(amplitude, 1);
      body.style.setProperty('--tc-gx', `${(50 + (ry / reach) * 46).toFixed(2)}%`);
      body.style.setProperty('--tc-gy', `${(50 - (rx / reach) * 46).toFixed(2)}%`);
      const energy = Math.min(1, Math.hypot(rx, ry) / reach);
      body.style.setProperty(
        '--tc-glare',
        (s.glare * Math.max(state.lift, energy) * (opacity < 1 ? smoother(opacity) : 1)).toFixed(3)
      );

      const shade = shadowRef.current;
      if (shade) {
        const strength = s.shadow * (opacity < 1 ? smoother(opacity) : 1);
        const offsetX = -Math.sin(radiansY) * 22;
        const offsetY = 12 + 16 * state.lift + Math.sin(radiansX) * 18 - state.ty * 0.6;
        const turn = Math.abs(Math.cos((state.flip * Math.PI) / 180));
        const spread = scale * (0.86 + 0.04 * state.lift);
        shade.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0) scale(${(spread * (0.2 + 0.8 * turn)).toFixed(4)}, ${spread.toFixed(4)})`;
        shade.style.opacity = (strength * (0.6 + 0.4 * state.lift)).toFixed(3);
      }

      const caption = captionRef.current;
      if (caption) {
        const show = s.tooltip && hovering ? 1 : 0;
        busy = step(state, 'shown', show, 16, 1, dt) || busy;
        const follow = 1 - Math.exp(-dt / 0.035);
        state.tx += (pointer.x - state.tx) * follow;
        state.tyy += (pointer.y - state.tyy) * follow;
        if (Math.abs(pointer.x - state.tx) + Math.abs(pointer.y - state.tyy) > 0.2) busy = true;
        pointer.vx *= Math.exp(-dt / 0.08);
        busy = step(state, 'tip', reduced ? 0 : clamp(-pointer.vx * 0.012, -14, 14), 18, 0.62, dt) || busy;
        caption.style.transform = `translate3d(${state.tx.toFixed(1)}px, ${state.tyy.toFixed(1)}px, 0) rotate(${state.tip.toFixed(2)}deg)`;
        caption.style.opacity = Math.max(0, state.shown).toFixed(3);
      }

      if ((busy || (!settle && s.intro)) && visible) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    wakeRef.current = wake;

    const locate = (event: PointerEvent | ReactPointerEvent<HTMLElement>, area: HTMLElement) => {
      const rect = area.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        width: Math.max(1, rect.width),
        height: Math.max(1, rect.height)
      };
    };

    const track = (event: PointerEvent | ReactPointerEvent<HTMLElement>): void => {
      const spot = locate(event, figure);
      const now = performance.now();
      const elapsed = Math.max(8, now - (pointer.last || now - 16)) / 1000;
      const dx = spot.x - pointer.x;
      pointer.vx += (dx / elapsed - pointer.vx) * 0.5;
      pointer.last = now;
      pointer.x = spot.x;
      pointer.y = spot.y;
      pointer.nx = clamp((spot.x - spot.width / 2) / (spot.width / 2), -1, 1);
      pointer.ny = clamp((spot.y - spot.height / 2) / (spot.height / 2), -1, 1);
    };

    const onEnter = (event: PointerEvent): void => {
      pointer.inside = true;
      pointer.mouse = event.pointerType === 'mouse' || event.pointerType === 'pen';
      const spot = locate(event, figure);
      pointer.x = spot.x;
      pointer.y = spot.y;
      state.tx = spot.x;
      state.tyy = spot.y;
      pointer.vx = 0;
      track(event);
      wake();
    };
    const onMove = (event: PointerEvent): void => {
      pointer.mouse = event.pointerType === 'mouse' || event.pointerType === 'pen';
      if (!pointer.inside && pointer.mouse) {
        pointer.inside = true;
        const spot = locate(event, figure);
        pointer.x = spot.x;
        pointer.y = spot.y;
        state.tx = spot.x;
        state.tyy = spot.y;
        pointer.vx = 0;
      }
      track(event);
      if (press.active && Math.hypot(event.clientX - press.x, event.clientY - press.y) > FLIP_THRESHOLD)
        press.moved = true;
      wake();
    };
    const onLeave = () => {
      pointer.inside = false;
      pointer.vx = 0;
      wake();
    };
    const onWindowMove = (event: PointerEvent): void => {
      if (pointer.inside && pointer.mouse && event.target instanceof Node && !figure.contains(event.target)) onLeave();
      if (!settingsRef.current.trackWindow || pointer.inside) return;
      const rect = figure.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      pointer.seen = true;
      pointer.nx = clamp((event.clientX - cx) / Math.max(1, window.innerWidth / 2), -1, 1);
      pointer.ny = clamp((event.clientY - cy) / Math.max(1, window.innerHeight / 2), -1, 1);
      wake();
    };
    const onWindowLeave = () => {
      pointer.seen = false;
      wake();
    };

    const askMotion = () => {
      const s = settingsRef.current;
      if (!s.gyroscope || !coarse || tilt.asked) return;
      tilt.asked = true;
      const orientationConstructor = window.DeviceOrientationEvent as typeof window.DeviceOrientationEvent & {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      const request = orientationConstructor?.requestPermission;
      if (typeof request === 'function') request.call(window.DeviceOrientationEvent).catch(() => {});
    };

    const onDown = (event: PointerEvent): void => {
      press.active = true;
      press.moved = false;
      press.x = event.clientX;
      press.y = event.clientY;
      pointer.mouse = event.pointerType === 'mouse' || event.pointerType === 'pen';
      if (!pointer.mouse) {
        pointer.inside = true;
        track(event);
      }
      askMotion();
      wake();
    };
    const onUp = (event: PointerEvent): void => {
      if (!press.active) return;
      press.active = false;
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') pointer.inside = false;
      wake();
    };
    const onCancel = () => {
      press.active = false;
      press.moved = true;
      pointer.inside = false;
      wake();
    };

    const onOrientation = (event: DeviceOrientationEvent): void => {
      if (event.gamma == null || event.beta == null) return;
      tilt.gamma = event.gamma;
      tilt.beta = event.beta;
      if (!tilt.calibrated) {
        tilt.baseGamma = event.gamma;
        tilt.baseBeta = event.beta;
        tilt.calibrated = true;
      }
      tilt.live = coarse;
      wake();
    };

    flipRef.current = () => {
      if (press.moved) return false;
      return true;
    };

    const onFocus = () => {
      focused = figure.matches(':focus-visible');
      wake();
    };
    const onBlur = () => {
      focused = false;
      wake();
    };

    figure.addEventListener('pointerenter', onEnter);
    figure.addEventListener('pointermove', onMove);
    figure.addEventListener('pointerleave', onLeave);
    figure.addEventListener('pointerdown', onDown);
    figure.addEventListener('focus', onFocus);
    figure.addEventListener('blur', onBlur);
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onCancel, { passive: true });
    window.addEventListener('pointermove', onWindowMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onWindowLeave);
    window.addEventListener('deviceorientation', onOrientation);

    const observer = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible && !entered && introAt < 0) introAt = performance.now() + settingsRef.current.introDelay;
      wake();
    });
    observer.observe(figure);

    wake();

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      flipRef.current = null;
      observer.disconnect();
      figure.removeEventListener('pointerenter', onEnter);
      figure.removeEventListener('pointermove', onMove);
      figure.removeEventListener('pointerleave', onLeave);
      figure.removeEventListener('pointerdown', onDown);
      figure.removeEventListener('focus', onFocus);
      figure.removeEventListener('blur', onBlur);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      window.removeEventListener('pointermove', onWindowMove);
      document.documentElement.removeEventListener('pointerleave', onWindowLeave);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, []);

  const flippable = Boolean(backContent) && flipOnClick;
  const interactive = flippable || Boolean(onClick);

  const toggle = () => {
    const next = !isFlipped;
    if (!controlled) setInnerFlipped(next);
    onFlip?.(next);
  };

  const activate = (event: ReactMouseEvent<HTMLElement>): void => {
    if (flipRef.current && !flipRef.current()) return;
    if (flippable) toggle();
    const mouseEvent: ReactMouseEvent<HTMLElement> = Object.assign(event, {
      button: 0,
      buttons: 0,
      clientX: 0,
      clientY: 0,
      screenX: 0,
      screenY: 0,
      pageX: 0,
      pageY: 0,
      movementX: 0,
      movementY: 0,
      relatedTarget: null,
      nativeEvent: new MouseEvent('click')
    });
    onClick?.(mouseEvent);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>): void => {
    if (!interactive || event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    if (event.repeat) return;
    if (flippable) toggle();
    const mouseEvent: ReactMouseEvent<HTMLElement> = Object.assign(event, {
      button: 0,
      buttons: 0,
      clientX: 0,
      clientY: 0,
      screenX: 0,
      screenY: 0,
      pageX: 0,
      pageY: 0,
      movementX: 0,
      movementY: 0,
      relatedTarget: null,
      nativeEvent: new MouseEvent('click')
    });
    onClick?.(mouseEvent);
  };

  const corner = toLength(radius);
  const glareRgb = (parseColor(glareColor) || [255, 255, 255]).join(', ');
  const bleed = Math.ceil(Math.sin((clamp(rotateAmplitude, 0, 60) * Math.PI) / 180) * 24 * Math.max(0, parallax)) + 1;
  const bodyStyle: CSSProperties & Record<'--tc-radius' | '--tc-glare-rgb', string> = {
    width: toLength(imageWidth),
    height: toLength(imageHeight),
    '--tc-radius': corner,
    '--tc-glare-rgb': glareRgb
  };
  const overlayStyle: CSSProperties & Record<'--tc-lift', string> = {
    '--tc-lift': `${overlayDepth}px`
  };
  const imageStyle: CSSProperties & Record<'--tc-depth', number> = {
    '--tc-depth': -24,
    top: `-${bleed}px`,
    left: `-${bleed}px`,
    width: `calc(100% + ${bleed * 2}px)`,
    height: `calc(100% + ${bleed * 2}px)`
  };

  return (
    <figure
      ref={figureRef}
      className={`rb-tilted-card-tilted-card ${className}`.trim()}
      style={{
        width: toLength(containerWidth),
        height: toLength(containerHeight),
        perspective: toLength(perspective),
        ...style
      }}
      data-interactive={interactive ? '' : undefined}
      data-flipped={isFlipped ? '' : undefined}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? 'button' : undefined}
      aria-pressed={flippable ? isFlipped : undefined}
      aria-label={interactive ? captionText || altText : undefined}
      onClick={interactive ? activate : undefined}
      onKeyDown={onKeyDown}
    >
      <div
        ref={shadowRef}
        className="rb-tilted-card-tilted-card__shadow"
        aria-hidden="true"
        style={{ width: toLength(imageWidth), height: toLength(imageHeight), borderRadius: corner }}
      />
      <div
        ref={bodyRef}
        className="rb-tilted-card-tilted-card__body"
        style={bodyStyle}
      >
        <div className="rb-tilted-card-tilted-card__face tilted-card__front">
          {imageSrc && (
            <img
              className="rb-tilted-card-tilted-card__img"
              src={imageSrc}
              alt={altText}
              draggable={false}
              style={imageStyle}
            />
          )}
          {children}
          <span className="rb-tilted-card-tilted-card__glare" aria-hidden="true" />
          <span className="rb-tilted-card-tilted-card__rim" aria-hidden="true" />
          <span className="rb-tilted-card-tilted-card__edge" aria-hidden="true" />
        </div>
        {backContent && (
          <div className="rb-tilted-card-tilted-card__face rb-tilted-card-tilted-card__back" aria-hidden={!isFlipped}>
            {backContent}
            <span className="rb-tilted-card-tilted-card__glare" aria-hidden="true" />
            <span className="rb-tilted-card-tilted-card__rim" aria-hidden="true" />
            <span className="rb-tilted-card-tilted-card__edge" aria-hidden="true" />
          </div>
        )}
        {displayOverlayContent && overlayContent && (
          <div className="rb-tilted-card-tilted-card__overlay" style={overlayStyle}>
            {overlayContent}
          </div>
        )}
      </div>
      {showTooltip && captionText && (
        <figcaption ref={captionRef} className="rb-tilted-card-tilted-card__caption">
          {captionText}
        </figcaption>
      )}
    </figure>
  );
};

export default TiltedCard;