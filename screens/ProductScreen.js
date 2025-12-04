import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal
} from 'react-native';
import { useProducts } from '../context/ProductContext';

export default function ProductScreen() {
  const { products, addProduct, updateProduct, deleteProduct, loading } = useProducts();
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddProduct = async () => {
    if (!name.trim() || !price.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      await addProduct({
        name: name.trim(),
        price: parseFloat(price)
      });
      setName('');
      setPrice('');
    } catch (error) {
      Alert.alert('Erreur', 'Impossible d\'ajouter le produit');
    }
  };

  const handleUpdateProduct = async () => {
    if (!name.trim() || !price.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      await updateProduct({
        ...editingProduct,
        name: name.trim(),
        price: parseFloat(price)
      });
      setEditingProduct(null);
      setName('');
      setPrice('');
      setModalVisible(false);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de modifier le produit');
    }
  };

  const handleDeleteProduct = (product) => {
    Alert.alert(
      'Supprimer',
      `Êtes-vous sûr de vouloir supprimer "${product.name}" ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          style: 'destructive',
          onPress: () => deleteProduct(product.id)
        }
      ]
    );
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setPrice(product.price.toString());
    setModalVisible(true);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nom du produit"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Prix"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />
        <Button
          title={editingProduct ? "Modifier le produit" : "Ajouter le produit"}
          onPress={editingProduct ? handleUpdateProduct : handleAddProduct}
        />
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.productItem}>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price} €</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity 
                style={styles.editButton}
                onPress={() => openEditModal(item)}
              >
                <Text style={styles.buttonText}>Modifier</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.deleteButton}
                onPress={() => handleDeleteProduct(item)}
              >
                <Text style={styles.buttonText}>Supprimer</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucun produit ajouté</Text>
        }
      />

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Modifier le produit</Text>
            <TextInput
              style={styles.input}
              placeholder="Nom du produit"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Prix"
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
            />
            <View style={styles.modalButtons}>
              <Button title="Annuler" onPress={() => {
                setModalVisible(false);
                setEditingProduct(null);
                setName('');
                setPrice('');
              }} />
              <Button title="Modifier" onPress={handleUpdateProduct} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  form: { marginBottom: 20 },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 10, 
    marginBottom: 10, 
    borderRadius: 5 
  },
  productItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  productInfo: { flex: 1 },
  productName: { fontSize: 16, fontWeight: 'bold' },
  productPrice: { fontSize: 14, color: '#666' },
  actions: { flexDirection: 'row' },
  editButton: { 
    backgroundColor: '#007AFF', 
    padding: 8, 
    borderRadius: 5, 
    marginRight: 10 
  },
  deleteButton: { 
    backgroundColor: '#FF3B30', 
    padding: 8, 
    borderRadius: 5 
  },
  buttonText: { color: 'white', fontSize: 12 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#666' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  modalContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(0,0,0,0.5)' 
  },
  modalContent: { 
    backgroundColor: 'white', 
    padding: 20, 
    borderRadius: 10, 
    width: '80%' 
  },
  modalTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 15, 
    textAlign: 'center' 
  },
  modalButtons: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 15 
  }
});