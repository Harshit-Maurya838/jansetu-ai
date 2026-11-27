import 'react-native-get-random-values'; // must run before any uuid generation
import { registerRootComponent } from 'expo';
import App from './App';

// Registers as "main", the name Expo Go and the native projects load.
registerRootComponent(App);
