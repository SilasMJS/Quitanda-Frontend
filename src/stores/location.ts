import { defineStore } from 'pinia';
import { ref } from 'vue';

export interface LocationState {
  latitude: number | null;
  longitude: number | null;
  label: string;
  isAuto: boolean;
}

export const useLocationStore = defineStore('location', () => {
  const latitude = ref<number | null>(null);
  const longitude = ref<number | null>(null);
  const label = ref<string>('Localidade');
  const isAuto = ref<boolean>(false);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const setLocation = (lat: number, lng: number, newLabel: string, automatic = false) => {
    latitude.value = lat;
    longitude.value = lng;
    label.value = newLabel;
    isAuto.value = automatic;
  };

  const detectLocation = async () => {
    if (!navigator.geolocation) {
      error.value = 'Geolocalização não é suportada pelo seu navegador.';
      return;
    }

    loading.value = true;
    error.value = null;

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setLocation(lat, lng, 'Localização Atual', true);
          loading.value = false;
          resolve({ lat, lng });
        },
        (err) => {
          loading.value = false;
          error.value = 'Não foi possível obter sua localização. Verifique as permissões.';
          console.error('Erro ao obter localização:', err);
          reject(err);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    });
  };

  return {
    latitude,
    longitude,
    label,
    isAuto,
    loading,
    error,
    setLocation,
    detectLocation
  };
});
