import { Stack } from 'expo-router';
import { TemaProvider, useTema } from '../contexts/TemaContext';

function StackComTema() {
  const { cores } = useTema();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: cores.fundo },
        headerTintColor: cores.textoTitulo,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="membro/[id]" options={{ title: 'Detalhes do Membro' }} />
      <Stack.Screen name="evento/[id]" options={{ title: 'Detalhes do Evento' }} />
      <Stack.Screen name="projeto/[id]" options={{ title: 'Detalhes do Projeto' }} />
      <Stack.Screen name="cliente/[id]" options={{ title: 'Detalhes do Cliente' }} />
      <Stack.Screen name="penalidade/[id]" options={{ title: 'Detalhes da Penalidade' }} />
      <Stack.Screen name="orcamento/[id]" options={{ title: 'Detalhes do Orçamento' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <TemaProvider>
      <StackComTema />
    </TemaProvider>
  );
}