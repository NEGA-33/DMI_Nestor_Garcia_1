import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useBancoContext } from '../providers/BancoProvider';

export default function Transferencias() {

  const [numeroCuenta, setNumeroCuenta] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState("");

  const { saldo, transferir } = useBancoContext();

  function handleTransferir() {
    const montoNum = parseFloat(monto);

    if (!numeroCuenta || !descripcion || !monto) {
      Alert.alert('Error', 'Completá todos los campos');
      return;
    }
    if (montoNum > saldo) {
      Alert.alert('Error', 'Saldo insuficiente');
      return;
    }

    transferir({
      id: Date.now(),
      monto: montoNum,
      descripcion: `${descripcion} - Cta: ${numeroCuenta}`
    });

    setNumeroCuenta('');
    setDescripcion('');
    setMonto('');
    Alert.alert('Éxito', 'Transferencia realizada');
  }

  return (
    <View style={estilos.contenedor}>

      <Text style={estilos.titulo}>Nueva Transferencia</Text>
      <Text style={estilos.saldo}>Saldo disponible: L. {saldo.toFixed(2)}</Text>

      <TextInput
        style={estilos.input}
        placeholder="Número de cuenta"
        value={numeroCuenta}
        onChangeText={setNumeroCuenta}
        keyboardType="numeric"
      />

      <TextInput
        style={estilos.input}
        placeholder="Destinatario"
        value={descripcion}
        onChangeText={setDescripcion}
      />

      <TextInput
        style={estilos.input}
        placeholder="Monto"
        value={monto}
        onChangeText={setMonto}
        keyboardType="numeric"
      />

      <TouchableOpacity style={estilos.boton} onPress={handleTransferir}>
        <Text style={estilos.textoBoton}>Transferir</Text>
      </TouchableOpacity>

    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { 
    flex: 1, 
    padding: 24, 
    backgroundColor: '#f5f5f5' 
  },
  titulo: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 8, 
    color: '#1a1a2e' 
  },
  saldo: { 
    fontSize: 14, 
    color: '#666', 
    marginBottom: 24 
  },
  input: { 
    backgroundColor: '#fff', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 16, 
    fontSize: 16 
  },
  boton: { 
    backgroundColor: '#0f3460', 
    padding: 16, 
    borderRadius: 10, 
    alignItems: 'center' 
  },
  textoBoton: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
});