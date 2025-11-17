import { useState, useEffect, useRef } from 'react';
import { useMatricula } from './useMatricula';
import { toast } from 'react-hot-toast';

export const useProgresso = (cursoId, etapas = []) => {
  const { matricula } = useMatricula(cursoId);
  const [progresso, setProgresso] = useState({
    percentualCompleto: 0,
    etapasCompletas: [],
    etapaAtual: 1,
    totalEtapas: etapas.length,
    proximaEtapa: null
  });

  useEffect(() => {
    if (matricula && etapas.length > 0) {
      const etapasCompletas = matricula.etapasCompletas || [];
      const percentualCompleto = Math.round((etapasCompletas.length / etapas.length) * 100);
      
      // Encontrar próxima etapa não completa
      const proximaEtapa = etapas.find(etapa => !etapasCompletas.includes(etapa.id));

      setProgresso({
        percentualCompleto,
        etapasCompletas,
        etapaAtual: matricula.etapaAtual || 1,
        totalEtapas: etapas.length,
        proximaEtapa: proximaEtapa || null,
        matricula
      });
    }
  }, [matricula, etapas]);

  const isEtapaCompleta = (etapaId) => {
    return progresso.etapasCompletas.includes(etapaId);
  };

  const getProximaEtapa = () => {
    return progresso.proximaEtapa;
  };

  const isCursoConcluido = () => {
    return progresso.percentualCompleto === 100;
  };

  return {
    ...progresso,
    isEtapaCompleta,
    getProximaEtapa,
    isCursoConcluido
  };
};

export const useVideoProgress = (onTimeUpdate, onComplete) => {
  const videoRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const current = video.currentTime;
      const total = video.duration;
      
      setCurrentTime(current);
      setDuration(total);
      
      if (total > 0) {
        const progressPercent = (current / total) * 100;
        setProgress(progressPercent);

        // Chamar callback
        if (onTimeUpdate) {
          onTimeUpdate(current, total, progressPercent);
        }

        // Verificar se completou (90% ou mais)
        if (progressPercent >= 90 && onComplete) {
          onComplete();
        }
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      setIsPlaying(false);
      if (onComplete) onComplete();
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handleEnded);
    };
  }, [onTimeUpdate, onComplete]);

  const play = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const pause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const seekTo = (time) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const setPlaybackRate = (rate) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  return {
    videoRef,
    currentTime,
    duration,
    isPlaying,
    progress,
    play,
    pause,
    seekTo,
    setPlaybackRate
  };
};

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Erro ao ler localStorage:', error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error('Erro ao salvar no localStorage:', error);
    }
  };

  const removeValue = () => {
    try {
      window.localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error('Erro ao remover do localStorage:', error);
    }
  };

  return [storedValue, setValue, removeValue];
};

export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    
    if (media.matches !== matches) {
      setMatches(media.matches);
    }

    const listener = () => setMatches(media.matches);
    media.addListener(listener);

    return () => media.removeListener(listener);
  }, [matches, query]);

  return matches;
};

export const useOnScreen = (ref, rootMargin = '0px') => {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIntersecting(entry.isIntersecting);
      },
      { rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, rootMargin]);

  return isIntersecting;
};
