import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Puente para el botón físico "atrás" de Android.
 * La app nativa puede llamar a window.onAndroidBack() (o emitir el evento
 * "android-back") y la navegación se resuelve con el historial de React Router
 * en lugar de cerrar la WebView.
 */
export default function AndroidBackBridge() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const goBack = () => {
      if (window.history.length > 1 && location.pathname !== '/') {
        navigate(-1);
        return true;
      }
      return false;
    };

    window.onAndroidBack = goBack;
    window.addEventListener('android-back', goBack);

    return () => {
      delete window.onAndroidBack;
      window.removeEventListener('android-back', goBack);
    };
  }, [navigate, location.pathname]);

  return null;
}