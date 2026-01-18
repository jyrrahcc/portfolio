import { useLenisContext } from '@/contexts/LenisContext';

// Hook to access Lenis instance
export const useLenis = () => {
  const { lenis } = useLenisContext();
  return lenis;
};