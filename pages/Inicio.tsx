import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { useBancoContext } from '../providers/BancoProvider';
import { Transaccion } from '../models/Transaccion';

export default function Inicio() {

  const { saldo, transacciones, depositar, retirar } = useBancoContext();

  return (
    <View style={estilos.contenedor}>

      <Text style={estilos.titulo}>Bienvenido a la Aplicacion de MiBanco</Text>

      <Text style={estilos.etiquetaSaldo}>Saldo Actual:</Text>
      <Text style={estilos.saldo}>L. {saldo.toFixed(2)}</Text>

      <TouchableOpacity style={estilos.botonDeposito} onPress={depositar}>
        <Text style={estilos.textoBoton}>Depositar L. 500</Text>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.botonRetiro} onPress={retirar}>
        <Text style={estilos.textoBoton}>Retirar L. 200</Text>
      </TouchableOpacity>

      <FlatList
        data={transacciones}
        keyExtractor={(item: Transaccion) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={estilos.tarjeta}>
            <Text style={estilos.textoTarjeta}>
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
    marginBottom: 16,
    backgroundColor: '#ffffcc'
  },
  etiquetaSaldo: { 
    fontSize: 14, 
    textAlign: 'center', 
    color: '#333' 
},
  saldo: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 16, 
    color: '#333' 
},
  botonDeposito: {
    backgroundColor: '#1a6fd4',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
  botonRetiro: {
    backgroundColor: '#c0392b',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 16,
  },
  textoBoton: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold' 
},
  tarjeta: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 14,
    marginBottom: 6,
    borderRadius: 6,
  },
  textoTarjeta: { 
    fontSize: 14, 
    textAlign: 'center', 
    color: '#333' 
},
});