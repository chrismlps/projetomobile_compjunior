import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';

type Penalidade = {
  id: string;
  membro: string;
  motivo: string;
  data: string;
  status: string;
}

export default function PenalidadeDetalhe() {
  const { id } = useLocalSearchParams();
  const { cores } = useTema();
  const [penalidade, setPenalidade] = useState<Penalidade | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem('@zeus:penalidades');
        const lista: Penalidade[] = salvo ? JSON.parse(salvo) : [];
        setPenalidade(lista.find((p) => p.id === id) || null);
      } catch {
        setPenalidade(null);
      }
    }
    carregar();
  }, [id]);

  if (!penalidade) {
    return (
      <View style={[styles.container, { backgroundColor: cores.fundo }]}>
        <Text style={[styles.erro, { color: cores.textoSubtitulo }]}>Penalidade não encontrada.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: cores.fundo }]}>
      <View style={[styles.card, { backgroundColor: cores.fundoCard, borderColor: cores.borda }]}>
        <Text style={[styles.nome, { color: cores.textoTitulo }]}>{penalidade.membro}</Text>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Motivo</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{penalidade.motivo}</Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Data</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{penalidade.data}</Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Status</Text>
          <Text style={[styles.valor, { color: penalidade.status === 'Pendente' ? cores.vermelho : cores.verde }]}>
            {penalidade.status}
          </Text>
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