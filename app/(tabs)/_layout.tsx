import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, Image, View } from 'react-native';
import { useTema } from '../../contexts/TemaContext';

export default function TabLayout() {
  const { cores, isDark, toggleTema } = useTema();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: cores.azulClaro,
        tabBarInactiveTintColor: cores.textoSubtitulo,
        tabBarStyle: {
          backgroundColor: cores.fundoCard,
          borderTopColor: cores.borda,
          borderTopWidth: 1,
        },
        headerStyle: { backgroundColor: cores.fundo },
        headerTintColor: cores.textoTitulo,
        headerTitleStyle: { fontWeight: 'bold' },
        headerLeft: () => (
          <Image
            source={require('../../assets/logo.png')}
            style={{ width: 32, height: 32, marginLeft: 16, resizeMode: 'contain' }}
          />
        ),
        headerRight: () => (
          <TouchableOpacity onPress={toggleTema} style={{ marginRight: 16 }}>
            <Ionicons
              name={isDark ? 'sunny' : 'moon'}
              size={22}
              color={cores.textoTitulo}
            />
          </TouchableOpacity>
        ),
      }}
    >
      <Tabs.Screen name="membros" options={{ title: 'Membros', tabBarIcon: ({ color }) => <Ionicons name="people" size={24} color={color} /> }} />
      <Tabs.Screen name="eventos" options={{ title: 'Eventos', tabBarIcon: ({ color }) => <Ionicons name="calendar" size={24} color={color} /> }} />
      <Tabs.Screen name="projetos" options={{ title: 'Projetos', tabBarIcon: ({ color }) => <Ionicons name="briefcase" size={24} color={color} /> }} />
      <Tabs.Screen name="clientes" options={{ title: 'Clientes', tabBarIcon: ({ color }) => <Ionicons name="business" size={24} color={color} /> }} />
      <Tabs.Screen name="penalidades" options={{ title: 'Penalidades', tabBarIcon: ({ color }) => <Ionicons name="warning" size={24} color={color} /> }} />
      <Tabs.Screen name="orcamentos" options={{ title: 'Orçamentos', tabBarIcon: ({ color }) => <Ionicons name="cash" size={24} color={color} /> }} />
    </Tabs>
  );
}