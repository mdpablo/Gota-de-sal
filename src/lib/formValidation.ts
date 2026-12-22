import { useEffect } from 'react';

type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const isFormControl = (el: EventTarget | null): el is FormControl =>
  el instanceof HTMLInputElement ||
  el instanceof HTMLSelectElement ||
  el instanceof HTMLTextAreaElement;

const linkError = (el: FormControl, shown: boolean) => {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) {
    el.setAttribute('aria-describedby', ids.join(' '));
  } else {
    el.removeAttribute('aria-describedby');
  }
};

const spokenText = (node: HTMLElement): string => {
  const copy = node.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
    n.replaceWith(`${n.getAttribute('aria-label')}: `);
  });
  return (copy.textContent || '').replace(/\s+/g, ' ').trim();
};

/**
 * Syncs native `:user-invalid` validation with ARIA states (`aria-invalid`,
 * conditional `aria-describedby`, and polite live-region announcements),
 * with an automatic fallback for browsers lacking `:user-invalid`.
 */
export function useAccessibleFormValidation(
  formRef: React.RefObject<HTMLFormElement | null>
) {
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && CSS.supports?.('selector(:user-invalid)');

    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'visually-hidden';
    document.body.append(announcer);

    let announceTimer: number | undefined;
    let announcedField: FormControl | null = null;
    const dirtyState = new WeakMap<FormControl, { hasInteracted: boolean; hasBlurred: boolean }>();
    const flagged = new WeakSet<FormControl>();
    const announced = new WeakSet<FormControl>();

    const announceError = (el: FormControl) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
      window.clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = window.setTimeout(() => {
        announcer.textContent = label + spokenText(errorEl);
      }, 450);
    };

    const syncAria = (el: FormControl, announce = false) => {
      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          window.clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    const updateFallbackState = (el: FormControl, announce = false) => {
      const isValid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !isValid);
      el.classList.toggle('user-valid-fallback', isValid);
      syncAria(el, announce);
    };

    form.querySelectorAll('input, select, textarea').forEach((node) => {
      if (isFormControl(node)) {
        node.setAttribute('aria-invalid', 'false');
      }
    });

    const onBlur = (e: Event) => {
      if (!isFormControl(e.target)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(e.target, state);
        if (state.hasInteracted) updateFallbackState(e.target, true);
        return;
      }
      syncAria(e.target, true);
    };

    const onInput = (e: Event) => {
      if (!isFormControl(e.target)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(e.target, state);
        if (state.hasBlurred) updateFallbackState(e.target, false);
        return;
      }
      if (e.target.hasAttribute('aria-invalid')) syncAria(e.target, false);
    };

    const onChange = (e: Event) => {
      if (!isFormControl(e.target)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(e.target, state);
        if (state.hasBlurred) updateFallbackState(e.target, true);
        return;
      }
      syncAria(e.target, true);
    };

    const onInvalid = (e: Event) => {
      if (!isFormControl(e.target)) return;
      announced.add(e.target);
      if (!supportsUserInvalid) {
        dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
        updateFallbackState(e.target, false);
        return;
      }
      syncAria(e.target, false);
    };

    const onReset = () => {
      window.setTimeout(() => {
        form.querySelectorAll('input, select, textarea').forEach((node) => {
          if (isFormControl(node)) {
            dirtyState.delete(node);
            node.classList.remove('user-invalid-fallback', 'user-valid-fallback');
            syncAria(node, false);
          }
        });
      });
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onChange, true);
    form.addEventListener('invalid', onInvalid, true);
    form.addEventListener('reset', onReset, true);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onChange, true);
      form.removeEventListener('invalid', onInvalid, true);
      form.removeEventListener('reset', onReset, true);
      announcer.remove();
    };
  }, [formRef]);
}
