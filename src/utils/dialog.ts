let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
    if (cachedSupportsDisplayTransition !== undefined) {
        return cachedSupportsDisplayTransition;
    }
    if (
        typeof window === 'undefined' ||
        !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
        !document.body
    ) {
        return false;
    }

    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    void getComputedStyle(probe).display;
    probe.style.display = 'none';
    cachedSupportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
    return (
        typeof window !== 'undefined' &&
        Boolean(window.CSS?.supports?.('overlay', 'auto')) &&
        canTransitionDisplay()
    );
}

/**
 * Smoothly closes a modal `<dialog>`, running a fallback exit animation
 * in browsers lacking discrete `overlay`/`display` transitions.
 */
export async function closeDialogAnimated(dialog: HTMLDialogElement): Promise<void> {
    if (!dialog.open) return;

    if (!supportsTopLayerExit()) {
        dialog.setAttribute('data-closing', '');
        const animations =
            typeof dialog.getAnimations === 'function'
                ? dialog.getAnimations({ subtree: true })
                : [];
        if (animations.length > 0) {
            await Promise.race([
                Promise.allSettled(animations.map((a) => a.finished)),
                new Promise((resolve) => window.setTimeout(resolve, 400)),
            ]);
        }
        if (!dialog.hasAttribute('data-closing')) return;
        dialog.removeAttribute('data-closing');
    }

    if (dialog.open) {
        dialog.close();
    }
}

/**
 * Coordinate-based backdrop click check for browsers without native `<dialog closedby="any">`.
 */
export function isBackdropClick(event: MouseEvent, dialog: HTMLDialogElement): boolean {
    if ('closedBy' in HTMLDialogElement.prototype) {
        return false;
    }
    if (event.target !== dialog) {
        return false;
    }
    const rect = dialog.getBoundingClientRect();
    const insideContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
    return !insideContent;
}
