import { View, FlatList, StyleSheet, Alert, Modal, TextInput, Text, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';
import Card from '../../components/Card';
import BotaoAdicionar from '../../components/BotaoAdicionar';
import DicaInteracao from '../../components/DicaInteracao';
import ListaVazia from '../../components/ListaVazia';
import projetosData from '../../data/projetos.json';

type Projeto = {
  id: string;
  nome: string;
  cliente: string;
  status: string;
  inicio: string;
  fim: string;
}

const CHAVE = '@zeus:projetos';

export default function ProjetosScreen() {
  const { cores } = useTema();
  const router = useRouter();
  const [projetos, setProjetos] = useState<Projeto[]>([]);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [editando, setEditando] = useState<Projeto | null>(null);
  const [nome, setNome] = useState('');
  const [cliente, setCliente] = useState('');
  const [status, setStatus] = useState('');
  const [inicio, setInicio] = useState('');
  const [fim, setFim] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE);
        setProjetos(salvo ? JSON.parse(salvo) : projetosData);
      } catch {
        setProjetos(projetosData);
      }
    }
    carregar();
  }, []);

  useEffect(() => {
    async function salvar() {
      try {
        await AsyncStorage.setItem(CHAVE, JSON.stringify(projetos));
      } catch (e) {
        console.log('Erro ao salvar:', e);
      }
    }
    if (projetos.length > 0) salvar();
  }, [projetos]);

  function abrirEdicao(projeto: Projeto) {
    setEditando(projeto);
    setNome(projeto.nome);
    setCliente(projeto.cliente);
    setStatus(projeto.status);
    setInicio(projeto.inicio);
    setFim(projeto.fim);
    setModalVisivel(true);
  }

  function fecharModal() {
    setModalVisivel(false);
    setEditando(null);
    setNome(''); setCliente(''); setStatus(''); setInicio(''); setFim('');
  }

  function salvar() {
    if (!nome || !cliente || !status) {
      Alert.alert('Atenção', 'Preencha pelo menos nome, cliente e status.');
      return;
    }

    if (editando) {
      setProjetos(projetos.map((p) =>
        p.id === editando.id ? { ...p, nome, cliente, status, inicio, fim } : p
      ));
    } else {
      const novo: Projeto = {
        id: Date.now().toString(),
        nome, cliente, status, inicio, fim,
      };
      setProjetos([...projetos, novo]);
    }

    fecharModal();
  }

  function deletarProjeto(id: string) {
    Alert.alert('Deletar Projeto', 'Tem certeza?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Deletar', style: 'destructive', onPress: () => setProjetos(projetos.filter((p) => p.id !== id)) },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: cores.fundo }]}>
      <FlatList
        data={projetos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: 16,
          paddingBottom: 100,
          flex: projetos.length === 0 ? 1 : undefined,
        }}
        ListHeaderComponent={<DicaInteracao />}
        ListEmptyComponent={<ListaVazia mensagem="Nenhum projeto cadastrado" icone="briefcase-outline" />}
        renderItem={({ item }) => (
          <Card
            titulo={item.nome}
            subtitulo={item.cliente}
            status={item.status}
            onPress={() => router.push(`/projeto/${item.id}`)}
            onDoublePress={() => abrirEdicao(item)}
            onLongPress={() => deletarProjeto(item.id)}
          />
        )}
      />

      <BotaoAdicionar onPress={() => setModalVisivel(true)} />

      <Modal visible={modalVisivel} animationType="slide" transparent>
        <View style={styles.modalFundo}>
          <View style={[styles.modalBox, { backgroundColor: cores.fundoModal, borderColor: cores.borda }]}>
            <Text style={[styles.modalTitulo, { color: cores.textoTitulo }]}>
              {editando ? 'Editar Projeto' : 'Novo Projeto'}
            </Text>

            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Nome" placeholderTextColor={cores.textoSubtitulo} value={nome} onChangeText={setNome} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Cliente" placeholderTextColor={cores.textoSubtitulo} value={cliente} onChangeText={setCliente} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Status (ex: Em andamento)" placeholderTextColor={cores.textoSubtitulo} value={status} onChangeText={setStatus} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Início (ex: 2026-01-01)" placeholderTextColor={cores.textoSubtitulo} value={inicio} onChangeText={setInicio} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Fim (ex: 2026-07-01)" placeholderTextColor={cores.textoSubtitulo} value={fim} onChangeText={setFim} />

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