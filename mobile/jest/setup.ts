// Native modules are not available under Jest.
jest.mock('expo-secure-store', () => require('./secureStoreMock'));
jest.mock('react-native-get-random-values', () => {
  const { webcrypto } = require('crypto');
  (globalThis as any).crypto = webcrypto;
});
