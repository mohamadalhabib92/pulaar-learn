// Démarrage sans réseau. Pas de Metro : le test Node charge ce fichier tel quel.
import type { BootStatus } from './persistCore.ts';

/** Ce que l’écran racine affiche selon la lecture locale. Même branche que Gate. */
export function screenForBoot(status: BootStatus): 'skeleton' | 'fallback' | 'app' | 'incompatible' {
  if (status === 'incompatible') return 'incompatible';
  if (status === 'timedOut') return 'fallback';
  if (status === 'ready' || status === 'offline') return 'app';
  return 'skeleton';
}
