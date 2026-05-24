import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';

type Membro = {
  id: string;
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
}

export default function MembroDetalhe() {
  const { id } = useLocalSearchParams();
  const { cores } = useTema();
  const [membro, setMembro] = useState<Membro | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem('@zeus:membros');
        const lista: Membro[] = salvo ? JSON.parse(salvo) : [];
        const encontrado = lista.find((m) => m.id === id);
        setMembro(encontrado || null);
      } catch {
        setMembro(null);
      }
    }
    carregar();
  }, [id]);

  if (!membro) {
    return (
      <View style={[styles.container, { backgroundColor: cores.fundo }]}>
        <Text style={[styles.erro, { color: cores.textoSubtitulo }]}>Membro não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: cores.fundo }]}>
      <View style={[styles.card, { backgroundColor: cores.fundoCard, borderColor: cores.borda }]}>
        <Text style={[styles.nome, { color: cores.textoTitulo }]}>{membro.nome}</Text>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Cargo</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{membro.cargo}</Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Email</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{membro.email}</Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Telefone</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{membro.telefone}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { borderRadius: 12, padding: 24, borderWidth: 1 },
  nome: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  linha: { marginBottom: 16, borderBottomWidth: 1, paddingBottom: 12 },
  label: { fontSize: 12, marginBottom: 4, textTransform: 'uppercase' },
  valor: { fontSize: 16 },
  erro: { fontSize: 16, textAlign: 'center', marginTop: 40 },
});