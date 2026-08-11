import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import ItemCompra from './ItemCompra';

export default function App() {
  const [texto, setTexto] = useState('');
  const [itens, setItens] = useState([]);

  function adicionarItem() {
    if (texto.trim() === '') return;

    const novoItem = {
      id: Date.now().toString(),
      nome: texto.trim(),
      comprado: false,
    };

    setItens([...itens, novoItem]);
    setTexto('');
  }

  function toggleComprado(id) {
    setItens(
      itens.map((item) =>
        item.id === id ? { ...item, comprado: !item.comprado } : item
      )
    );
  }

  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Lista de Compras</Text>

        <View style={styles.inputGroup}>
          <TextInput
            style={styles.input}
            placeholder="Digite um item da lista"
            value={texto}
            onChangeText={(novoTexto) => setTexto(novoTexto)}
          />

          <TouchableOpacity style={styles.botao} onPress={adicionarItem}>
            <Text style={styles.textoBotao}>Adicionar</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.lista}>
          {itens.map((item) => (
            <ItemCompra
              key={item.id}
              nome={item.nome}
              comprado={item.comprado}
              onToggle={() => toggleComprado(item.id)}
            />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#f7fafc',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 20,
    marginTop: 10,
  },
  inputGroup: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    marginRight: 8,
  },
  botao: {
    backgroundColor: '#3182ce',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 15,
  },
  lista: {
    flex: 1,
  },
});