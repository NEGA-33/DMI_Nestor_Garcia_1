import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useBancoContext } from '../providers/BancoProvider';
import { Transaccion } from '../models/Transaccion';

export default function Historico() {

  const { transacciones } = useBancoContext();

  return (
    <View style={estilos.contenedor}>

      <Text style={estilos.titulo}>Historial de Transacciones</Text>

      <FlatList
        data={transacciones}
        keyExtractor={(item: Transaccion) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={estilos.tarjeta}>
            <Text style={estilos.texto}>
              {item.descripcion} L. {item.monto.toFixed(2)}
            </Text>
          </View>
        )}
      />

    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, padding: 24, backgroundColor: '#fff' },
  titulo: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    textAlign: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 8,
    backgroundColor: '#ffffcc'
  },
  tarjeta: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 14,
    marginBottom: 6,
    borderRadius: 6,
  },
  texto: { 
    fontSize: 14, 
    textAlign: 'center', 
    color: '#333' 
  },
});