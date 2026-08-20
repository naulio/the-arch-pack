"use client";

import { useSyncExternalStore } from "react";

/**
 * Lectures de l'état du navigateur.
 *
 * `useSyncExternalStore` est l'outil prévu pour ça : il lit une valeur qui
 * vit en dehors de React, sert une valeur de repli pendant le rendu serveur,
 * et évite le passage par un effet qui déclencherait un rendu en cascade.
 */

/** Valeur figée pour la durée de la page : rien à écouter. */
const noSubscription = () => () => {};

/** Nom d'hôte courant. `null` pendant le rendu serveur. */
export function useHostname(): string | null {
  return useSyncExternalStore(
    noSubscription,
    () => window.location.hostname,
    () => null,
  );
}

const SCROLL_THRESHOLD = 12;

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * Vrai dès que la page a quitté le haut du document. Sert à poser
 * l'en-tête : transparent sur le hero, opaque ensuite.
 */
export function useScrolled(): boolean {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLL_THRESHOLD,
    () => false,
  );
}

function subscribeToResize(onChange: () => void) {
  window.addEventListener("resize", onChange, { passive: true });
  return () => window.removeEventListener("resize", onChange);
}

/**
 * Hauteur de la fenêtre, en pixels. Sert à convertir une distance de
 * défilement en progression, sans dépendre d'une mesure d'élément.
 *
 * Repli à 1 pendant le rendu serveur : la valeur n'est utilisée que comme
 * dénominateur, et une division par zéro n'aurait aucun sens.
 */
export function useViewportHeight(): number {
  return useSyncExternalStore(
    subscribeToResize,
    () => window.innerHeight || 1,
    () => 1,
  );
}
