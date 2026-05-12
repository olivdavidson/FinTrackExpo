import { registerRootComponent } from 'expo';
import App from './App';

// registerRootComponent garante que o app funciona
// tanto com "expo start" quanto com bare workflow
registerRootComponent(App);
