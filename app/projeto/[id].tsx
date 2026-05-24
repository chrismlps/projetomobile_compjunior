import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';

type Projeto = {
  id: string;
  nome: string;
  cliente: string;
  status: string;
  inicio: string;
  fim: string;
}

export default function ProjetoDetalhe() {
  const { id } = useLocalSearchParams();
  const { cores } = useTema();
  const [projeto, setProjeto] = useState<Projeto | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem('@zeus:projetos');
        const lista: Projeto[] = salvo ? JSON.parse(salvo) : [];
        setProjeto(lista.find((p) => p.id === id) || null);
      } catch {
        setProjeto(null);
      }
    }
    carregar();
  }, [id]);

  if (!projeto) {
    return (
      <View style={[styles.container, { backgroundColor: cores.fundo }]}>
        <Text style={[styles.erro, { color: cores.textoSubtitulo }]}>Projeto não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: cores.fundo }]}>
      <View style={[styles.card, { backgroundColor: cores.fundoCard, borderColor: cores.borda }]}>
        <Text style={[styles.nome, { color: cores.textoTitulo }]}>{projeto.nome}</Text>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Cliente</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{projeto.cliente}</Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Status</Text>
          <Text style={[styles.valor, { color: cores.azulClaro }]}>{projeto.status}</Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Início</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{projeto.inicio}</Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Fim</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{projeto.fim}</Text>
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