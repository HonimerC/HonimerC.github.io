import { LucideIcon, Zap, Gamepad2, Volume2 } from 'lucide-react';

// Iconos por categoría (id de categoría -> icono lucide).
// Se consulta por id para no pasar componentes entre server y client components.
export const categoryIcons: Record<string, LucideIcon> = {
  proteccion: Zap,
  gaming: Gamepad2,
  audio: Volume2,
};

export const getCategoryIcon = (id: string): LucideIcon => categoryIcons[id] ?? Zap;
