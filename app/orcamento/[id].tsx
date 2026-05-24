import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';

type Orcamento = {
  id: string;
  projeto: string;
  cliente: string;
  valor: number;
  status: string;
  data: string;
}

export default function OrcamentoDetalhe() {
  const { id } = useLocalSearchParams();
  const { cores } = useTema();
  const [orcamento, setOrcamento] = useState<Orcamento | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem('@zeus:orcamentos');
        const lista: Orcamento[] = salvo ? JSON.parse(salvo) : [];
        setOrcamento(lista.find((o) => o.id === id) || null);
      } catch {
        setOrcamento(null);
      }
    }
    carregar();
  }, [id]);

  if (!orcamento) {
    return (
      <View style={[styles.container, { backgroundColor: cores.fundo }]}>
        <Text style={[styles.erro, { color: cores.textoSubtitulo }]}>Orçamento não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: cores.fundo }]}>
      <View style={[styles.card, { backgroundColor: cores.fundoCard, borderColor: cores.borda }]}>
        <Text style={[styles.nome, { color: cores.textoTitulo }]}>{orcamento.projeto}</Text>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Cliente</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{orcamento.cliente}</Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Valor</Text>
          <Text style={[styles.valor, { color: cores.azulClaro, fontWeight: 'bold' }]}>
            R$ {orcamento.valor.toFixed(2)}
          </Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Status</Text>
          <Text style={[styles.valor, {
            color: orcamento.status === 'Aprovado' ? cores.verde :
                   orcamento.status === 'Concluído' ? cores.azulStatus : cores.vermelho
          }]}>
            {orcamento.status}
          </Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Data</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{orcamento.data}</Text>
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