import { ThemeStudioProvider } from '@/context/ThemeStudioContext';
import { ThemeStudioShell } from '@/components/editor/ThemeStudioShell';

export default function HomePage() {
  return (
    <ThemeStudioProvider>
      <ThemeStudioShell />
    </ThemeStudioProvider>
  );
}
