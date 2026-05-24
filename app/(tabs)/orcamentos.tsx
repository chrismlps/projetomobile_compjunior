import { View, FlatList, StyleSheet, Alert, Modal, TextInput, Text, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';
import Card from '../../components/Card';
import BotaoAdicionar from '../../components/BotaoAdicionar';
import DicaInteracao from '../../components/DicaInteracao';
import ListaVazia from '../../components/ListaVazia';
import orcamentosData from '../../data/orcamentos.json';

type Orcamento = {
  id: string;
  projeto: string;
  cliente: string;
  valor: number;
  status: string;
  data: string;
}

const CHAVE = '@zeus:orcamentos';

export default function OrcamentosScreen() {
  const { cores } = useTema();
  const router = useRouter();
  const [orcamentos, setOrcamentos] = useState<Orcamento[]>([]);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [editando, setEditando] = useState<Orcamento | null>(null);
  const [projeto, setProjeto] = useState('');
  const [cliente, setCliente] = useState('');
  const [valor, setValor] = useState('');
  const [status, setStatus] = useState('');
  const [data, setData] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE);
        setOrcamentos(salvo ? JSON.parse(salvo) : orcamentosData);
      } catch {
        setOrcamentos(orcamentosData);
      }
    }
    carregar();
  }, []);

  useEffect(() => {
    async function salvar() {
      try {
        await AsyncStorage.setItem(CHAVE, JSON.stringify(orcamentos));
      } catch (e) {
        console.log('Erro ao salvar:', e);
      }
    }
    if (orcamentos.length > 0) salvar();
  }, [orcamentos]);

  function abrirEdicao(orcamento: Orcamento) {
    setEditando(orcamento);
    setProjeto(orcamento.projeto);
    setCliente(orcamento.cliente);
    setValor(orcamento.valor.toString());
    setStatus(orcamento.status);
    setData(orcamento.data);
    setModalVisivel(true);
  }

  function fecharModal() {
    setModalVisivel(false);
    setEditando(null);
    setProjeto(''); setCliente(''); setValor(''); setStatus(''); setData('');
  }

  function salvar() {
    if (!projeto || !cliente || !valor) {
      Alert.alert('Atenção', 'Preencha pelo menos projeto, cliente e valor.');
      return;
    }

    if (editando) {
      setOrcamentos(orcamentos.map((o) =>
        o.id === editando.id ? { ...o, projeto, cliente, valor: parseFloat(valor), status, data } : o
      ));
    } else {
      const novo: Orcamento = {
        id: Date.now().toString(),
        projeto, cliente,
        valor: parseFloat(valor),
        status: status || 'Pendente',
        data,
      };
      setOrcamentos([...orcamentos, novo]);
    }

    fecharModal();
  }

  function deletarOrcamento(id: string) {
    Alert.alert('Deletar Orçamento', 'Tem certeza?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Deletar', style: 'destructive', onPress: () => setOrcamentos(orcamentos.filter((o) => o.id !== id)) },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: cores.fundo }]}>
      <FlatList
        data={orcamentos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: 16,
          paddingBottom: 100,
          flex: orcamentos.length === 0 ? 1 : undefined,
        }}
        ListHeaderComponent={<DicaInteracao />}
        ListEmptyComponent={<ListaVazia mensagem="Nenhum orçamento cadastrado" icone="cash-outline" />}
        renderItem={({ item }) => (
          <Card
            titulo={item.projeto}
            subtitulo={`Cliente: ${item.cliente} · R$ ${item.valor.toFixed(2)}`}
            status={item.status}
            onPress={() => router.push(`/orcamento/${item.id}`)}
            onDoublePress={() => abrirEdicao(item)}
            onLongPress={() => deletarOrcamento(item.id)}
          />
        )}
      />

      <BotaoAdicionar onPress={() => setModalVisivel(true)} />

      <Modal visible={modalVisivel} animationType="slide" transparent>
        <View style={styles.modalFundo}>
          <View style={[styles.modalBox, { backgroundColor: cores.fundoModal, borderColor: cores.borda }]}>
            <Text style={[styles.modalTitulo, { color: cores.textoTitulo }]}>
              {editando ? 'Editar Orçamento' : 'Novo Orçamento'}
            </Text>

            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Projeto" placeholderTextColor={cores.textoSubtitulo} value={projeto} onChangeText={setProjeto} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Cliente" placeholderTextColor={cores.textoSubtitulo} value={cliente} onChangeText={setCliente} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Valor (ex: 3500.00)" placeholderTextColor={cores.textoSubtitulo} value={valor} onChangeText={setValor} keyboardType="numeric" />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Status (ex: Aprovado)" placeholderTextColor={cores.textoSubtitulo} value={status} onChangeText={setStatus} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Data (ex: 2026-01-15)" placeholderTextColor={cores.textoSubtitulo} value={data} onChangeText={setData} />

            <TouchableOpacity style={[styles.botaoSalvar, { backgroundColor: cores.azulClaro }]} onPress={salvar}>
              <Text style={styles.botaoTexto}>{editando ? 'Atualizar' : 'Salvar'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botaoCancelar} onPress={fecharModal}>
              <Text style={[styles.botaoCancelarTexto, { color: cores.textoSubtitulo }]}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  modalFundo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 24 },
  modalBox: { borderRadius: 12, padding: 24, borderWidth: 1 },
  modalTitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  input: { borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12, fontSize: 14 },
  botaoSalvar: { padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 8 },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  botaoCancelar: { padding: 14, alignItems: 'center' },
  botaoCancelarTexto: { fontSize: 14 },
});