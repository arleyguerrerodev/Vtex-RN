import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ScrollView } from 'react-native';
import Constants from 'expo-constants';

import { productDetailsUrl } from '../constants/vtex';

export default function HomeScreen() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  async function loadProduct() {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const baseUrl = (Constants.expoConfig?.extra as { VTEX_IO_BASE_URL?: string } | undefined)
        ?.VTEX_IO_BASE_URL;
      if (!baseUrl) {
        setError('Falta configurar `expo.extra.VTEX_IO_BASE_URL` en `app.json`.');
        return;
      }

      const url = productDetailsUrl(code.trim());
      const resp = await fetch(url);
      const json = await resp.json().catch(() => ({}));

      if (!resp.ok) {
        setError(json?.error ? String(json.error) : `HTTP ${resp.status}`);
        return;
      }

      setData(json);
    } catch (e: any) {
      setError(e?.message ? String(e.message) : 'Error inesperado');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detalles de producto (VTEX IO)</Text>

      <View style={styles.form}>
        <Text style={styles.label}>SKU / code</Text>
        <TextInput
          style={styles.input}
          value={code}
          onChangeText={setCode}
          placeholder="Ej: 1 o tu SKU code"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Pressable style={styles.button} onPress={loadProduct} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Cargando...' : 'Consultar'}</Text>
        </Pressable>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {data ? (
        <ScrollView style={styles.result} contentContainerStyle={{ paddingBottom: 24 }}>
          <Text style={styles.resultTitle}>Respuesta</Text>
          <Text style={styles.pre}>{JSON.stringify(data, null, 2)}</Text>
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 16,
  },
  form: {
    width: '100%',
    maxWidth: 520,
    gap: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#11181C',
  },
  input: {
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d0d7de',
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  button: {
    height: 44,
    borderRadius: 8,
    backgroundColor: '#0a7ea4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  error: {
    marginTop: 12,
    color: '#b00020',
    fontWeight: '500',
  },
  result: {
    width: '100%',
    maxWidth: 720,
    marginTop: 18,
    alignSelf: 'center',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  pre: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#11181C',
  },
});
