// Lightweight no-op stub used when bundling web or browser-extension targets
// so client/package.json stays free of @capacitor/* dependencies.

export const Capacitor = {
  isNativePlatform: () => false,
  getPlatform: () => 'web',
  isPluginAvailable: () => false,
};

export function registerPlugin() {
  return new Proxy(
    {},
    {
      get(_target, prop) {
        if (prop === 'then') return undefined;
        return async () => {
          throw new Error(`Capacitor plugin method "${String(prop)}" is unavailable outside native builds.`);
        };
      },
    }
  );
}

export const App = {
  addListener: async () => ({
    remove: async () => {},
  }),
};
