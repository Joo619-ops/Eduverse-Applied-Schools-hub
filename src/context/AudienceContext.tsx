import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export type AudienceMode = 'school' | 'parent';

interface AudienceContextValue {
  audience: AudienceMode;
  setAudience: (mode: AudienceMode) => void;
  showGateway: boolean;
  selectAudienceFromGateway: (mode: AudienceMode) => void;
  openGateway: () => void;
}

const AudienceContext = createContext<AudienceContextValue | null>(null);

function detectInitialAudience(): {
  mode: AudienceMode;
  fromUrl: boolean;
} {
  if (typeof window === 'undefined') {
    return { mode: 'school', fromUrl: false };
  }

  const params = new URLSearchParams(window.location.search);
  const urlMode = params.get('mode')?.toLowerCase();
  const hash = window.location.hash.toLowerCase();

  // Only skip the welcoming Entry Gateway if an explicit audience link (?mode=parent / ?mode=school / #parent / #school) is used
  if (urlMode === 'parent' || hash === '#parent' || hash === '#b2c') {
    return { mode: 'parent', fromUrl: true };
  }
  if (
    urlMode === 'school' ||
    hash === '#school' ||
    hash === '#b2b' ||
    hash === '#tech-plans' ||
    hash === '#business-plans' ||
    hash === '#study-plans' ||
    hash === '#business-study-plans'
  ) {
    return { mode: 'school', fromUrl: true };
  }

  return { mode: 'school', fromUrl: false };
}

export function AudienceProvider({ children }: { children: ReactNode }) {
  const initial = detectInitialAudience();
  const [audience, setAudienceState] = useState<AudienceMode>(initial.mode);
  const [showGateway, setShowGateway] = useState<boolean>(!initial.fromUrl);

  const setAudience = (mode: AudienceMode) => {
    setAudienceState(mode);
  };

  const selectAudienceFromGateway = (mode: AudienceMode) => {
    setAudience(mode);
    setShowGateway(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openGateway = () => {
    setShowGateway(true);
  };

  useEffect(() => {
    const onHashOrPop = () => {
      const params = new URLSearchParams(window.location.search);
      const urlMode = params.get('mode')?.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (urlMode === 'parent' || hash === '#parent' || hash === '#b2c') {
        setAudience('parent');
        setShowGateway(false);
      } else if (urlMode === 'school' || hash === '#school' || hash === '#b2b') {
        setAudience('school');
        setShowGateway(false);
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  return (
    <AudienceContext.Provider
      value={{
        audience,
        setAudience,
        showGateway,
        selectAudienceFromGateway,
        openGateway,
      }}
    >
      {children}
    </AudienceContext.Provider>
  );
}

export function useAudience() {
  const ctx = useContext(AudienceContext);
  if (!ctx) {
    throw new Error('useAudience must be used inside AudienceProvider');
  }
  return ctx;
}
