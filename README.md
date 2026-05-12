# FinTrack — React Native + Expo

Aplicativo de gestão de gastos pessoais com Expo SDK 51.

## Início rápido

```bash
# Instalar dependências
npm install

# Iniciar o projeto
npx expo start

# Abrir no dispositivo
# → Escaneie o QR code com o app Expo Go (iOS/Android)
# → Pressione 'i' para simulador iOS
# → Pressione 'a' para emulador Android
# → Pressione 'w' para web
```

## Estrutura

```
FinTrackExpo/
├── App.tsx                          # Entry point com SplashScreen
├── index.ts                         # registerRootComponent (Expo)
├── app.json                         # Config Expo (bundle ID, ícones, splash)
├── babel.config.js                  # babel-preset-expo
├── package.json
├── tsconfig.json
└── src/
    ├── theme/index.ts               # Cores, espaçamento, tipografia
    ├── utils/mockData.ts            # Dados mockados
    ├── navigation/
    │   ├── types.ts                 # Tipos TypeScript de todas as rotas
    │   ├── RootNavigator.tsx        # Auth | Main
    │   ├── AuthNavigator.tsx        # Stack: Login
    │   ├── MainTabNavigator.tsx     # Bottom Tabs com @expo/vector-icons
    │   ├── HomeNavigator.tsx        # Stack: Home → Categories
    │   └── ProfileNavigator.tsx    # Stack: Profile → Edit/Security/...
    ├── components/common/           # Card, Avatar, AmountText, etc.
    └── screens/
        ├── Auth/LoginScreen.tsx     # Login + Google/Facebook/X + LinearGradient
        ├── Home/HomeScreen.tsx
        ├── Balance/BalanceScreen.tsx
        ├── Analytics/AnalyticsScreen.tsx
        ├── Transactions/TransactionsScreen.tsx
        ├── Categories/CategoriesScreen.tsx
        └── Profile/                 # Profile + 4 sub-telas
```

## Diferenças em relação ao React Native puro

| Aspecto              | React Native puro              | Esta versão (Expo)                  |
|----------------------|--------------------------------|-------------------------------------|
| Entry point          | `AppRegistry.registerComponent`| `registerRootComponent` (expo)      |
| Gradientes           | `react-native-linear-gradient` | `expo-linear-gradient`              |
| Ícones               | `react-native-vector-icons`    | `@expo/vector-icons` (Ionicons)     |
| StatusBar            | `react-native` StatusBar       | `expo-status-bar`                   |
| Splash Screen        | manual                         | `expo-splash-screen`                |
| Auth Social          | SDKs nativos separados         | `expo-auth-session` + `expo-web-browser` |
| Configuração iOS/Android | `ios/`, `android/` pastas | `app.json` (managed workflow)       |
| Sem `pod install`    | ❌ necessário                   | ✅ não precisa                       |

## Autenticação Social

Edite `LoginScreen.tsx` e adicione suas credenciais:

### Google
```tsx
import * as Google from 'expo-auth-session/providers/google';
const [request, response, promptAsync] = Google.useAuthRequest({
  clientId: 'SEU_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
});
```

### Facebook
```tsx
import * as Facebook from 'expo-auth-session/providers/facebook';
const [request, response, promptAsync] = Facebook.useAuthRequest({
  clientId: 'SEU_FACEBOOK_APP_ID',
});
```

## Próximos passos

- [ ] Conectar autenticação real (Google, Facebook, X)
- [ ] Adicionar Context API ou Zustand para estado global
- [ ] Integrar API de dados (supabase, firebase ou backend próprio)
- [ ] Implementar `react-native-gifted-charts` para gráficos avançados
- [ ] Adicionar tela de criação de transação com FAB button
- [ ] Push notifications com `expo-notifications`
- [ ] Biometria com `expo-local-authentication`
