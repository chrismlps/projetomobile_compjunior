import { View, FlatList, StyleSheet, Alert, Modal, TextInput, Text, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';
import Card from '../../components/Card';
import BotaoAdicionar from '../../components/BotaoAdicionar';
import DicaInteracao from '../../components/DicaInteracao';
import ListaVazia from '../../components/ListaVazia';
import clientesData from '../../data/clientes.json';

type Cliente = {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
}

const CHAVE = '@zeus:clientes';

export default function ClientesScreen() {
  const { cores } = useTema();
  const router = useRouter();
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [editando, setEditando] = useState<Cliente | null>(null);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cidade, setCidade] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE);
        setClientes(salvo ? JSON.parse(salvo) : clientesData);
      } catch {
        setClientes(clientesData);
      }
    }
    carregar();
  }, []);

  useEffect(() => {
    async function salvar() {
      try {
        await AsyncStorage.setItem(CHAVE, JSON.stringify(clientes));
      } catch (e) {
        console.log('Erro ao salvar:', e);
      }
    }
    if (clientes.length > 0) salvar();
  }, [clientes]);

  function abrirEdicao(cliente: Cliente) {
    setEditando(cliente);
    setNome(cliente.nome);
    setEmail(cliente.email);
    setTelefone(cliente.telefone);
    setCidade(cliente.cidade);
    setModalVisivel(true);
  }

  function fecharModal() {
    setModalVisivel(false);
    setEditando(null);
    setNome(''); setEmail(''); setTelefone(''); setCidade('');
  }

  function salvar() {
    if (!nome || !email) {
      Alert.alert('Atenção', 'Preencha pelo menos nome e email.');
      return;
    }

    if (editando) {
      setClientes(clientes.map((c) =>
        c.id === editando.id ? { ...c, nome, email, telefone, cidade } : c
      ));
    } else {
      const novo: Cliente = {
        id: Date.now().toString(),
        nome, email, telefone, cidade,
      };
      setClientes([...clientes, novo]);
    }

    fecharModal();
  }

  function deletarCliente(id: string) {
    Alert.alert('Deletar Cliente', 'Tem certeza?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Deletar', style: 'destructive', onPress: () => setClientes(clientes.filter((c) => c.id !== id)) },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: cores.fundo }]}>
      <FlatList
        data={clientes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: 16,
          paddingBottom: 100,
          flex: clientes.length === 0 ? 1 : undefined,
        }}
        ListHeaderComponent={<DicaInteracao />}
        ListEmptyComponent={<ListaVazia mensagem="Nenhum cliente cadastrado" icone="business-outline" />}
        renderItem={({ item }) => (
          <Card
            titulo={item.nome}
            subtitulo={item.email}
            extra={item.cidade}
            onPress={() => router.push(`/cliente/${item.id}`)}
            onDoublePress={() => abrirEdicao(item)}
            onLongPress={() => deletarCliente(item.id)}
          />
        )}
      />

      <BotaoAdicionar onPress={() => setModalVisivel(true)} />

      <Modal visible={modalVisivel} animationType="slide" transparent>
        <View style={styles.modalFundo}>
          <View style={[styles.modalBox, { backgroundColor: cores.fundoModal, borderColor: cores.borda }]}>
            <Text style={[styles.modalTitulo, { color: cores.textoTitulo }]}>
              {editando ? 'Editar Cliente' : 'Novo Cliente'}
            </Text>

            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Nome" placeholderTextColor={cores.textoSubtitulo} value={nome} onChangeText={setNome} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Email" placeholderTextColor={cores.textoSubtitulo} value={email} onChangeText={setEmail} keyboardType="email-address" />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Telefone" placeholderTextColor={cores.textoSubtitulo} value={telefone} onChangeText={setTelefone} keyboardType="phone-pad" />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Cidade" placeholderTextColor={cores.textoSubtitulo} value={cidade} onChangeText={setCidade} />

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