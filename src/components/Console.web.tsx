
import React from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Text, Button } from 'react-native-paper';
import Music from './Music';

type Props = {
  children: React.ReactNode;
  onMove: (delta: number) => void;
  onA: () => void;
  onB: () => void;
  onStart: () => void;
};

export default function Console({
  children,
  onMove,
  onA,
  onB,
  onStart
}: Props) {

  const key = (label: string, fn: () => void) => (
    <Pressable
      onPress={fn}
      style={({ pressed }) => [
        s.key,
        pressed && { opacity: 0.55 }
      ]}
    >
      <Text style={s.keyText}>{label}</Text>
    </Pressable>
  );

  return (
    <ScrollView contentContainerStyle={s.outer}>

      {/* Carcaça do Game Boy */}
      <div style={{
        width: '100%',
        maxWidth: 650,
        margin: '0 auto',
        boxSizing: 'border-box',
        backgroundColor: '#6252a5',
        border: '4px solid #8474c6',
        borderRadius: 32,
        padding: 10
      }}>

        {/* Nome do console */}
        <View style={s.top}>
          <Text style={s.logo}>Senacstation</Text>

          <Text style={{
            color: '#baff9c',
            fontSize: 11
          }}>
            ● POWER
          </Text>
        </View>

        {/* Moldura preta da tela */}
        <div style={{
          backgroundColor: '#242331',
          padding: 12,
          borderRadius: 18,
          marginTop: 8
        }}>

          {/* Tela LCD: todo o jogo fica aqui */}
          <div style={{
            backgroundColor: '#dce9b1',
            border: '3px solid #111827',
            padding: 8,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            height: 'auto',
            overflow: 'hidden',
            boxSizing: 'border-box'
          }}>

            {/* Pokémon, menu, atributos e experiência */}
            {children}

            {/* Música dentro da tela */}
            <Music />

          </div>

          <Text style={s.brand}>
            GAME BOY{' '}
            <Text style={{
              color: '#bcb4ff',
              fontStyle: 'italic'
            }}>
              ADVANCE
            </Text>
          </Text>

        </div>

        {/* Controles físicos fora da tela */}
        <View style={s.controls}>

          <View style={{ alignItems: 'center' }}>

            {key('▲', () => onMove(-1))}

            <View style={{ flexDirection: 'row' }}>
              {key('◀', () => onMove(-1))}
              <View style={s.key} />
              {key('▶', () => onMove(1))}
            </View>

            {key('▼', () => onMove(1))}

          </View>

          {/* Botões A e B */}
          <View style={s.ab}>

            <Button
              mode="contained"
              buttonColor="#292638"
              textColor="#ffffff"
              style={s.round}
              onPress={onB}
            >
              B
            </Button>

            <Button
              mode="contained"
              buttonColor="#292638"
              textColor="#ffffff"
              style={[s.round, { marginTop: -25 }]}
              onPress={onA}
            >
              A
            </Button>

          </View>

        </View>

        {/* SELECT, START e saída de som */}
        <View style={s.bottom}>

          <Button
            textColor="#ffffff"
            compact
            onPress={onB}
          >
            SELECT / B
          </Button>

          <Button
            textColor="#ffffff"
            compact
            onPress={onStart}
          >
            START
          </Button>

          <View style={{ gap: 4 }}>
            {[0, 1, 2, 3].map(i => (
              <View
                key={i}
                style={{
                  width: 34,
                  height: 4,
                  borderRadius: 3,
                  backgroundColor: '#393268',
                  transform: [{ rotate: '-18deg' }]
                }}
              />
            ))}
          </View>

        </View>

        <Text style={s.hint}>
          D-PAD: navegar • A: confirmar • B: anterior
        </Text>

      </div>

    </ScrollView>
  );
}

const s = StyleSheet.create({

  outer: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    padding: 10,
    backgroundColor: '#18172a'
  },

  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  logo: {
    color: '#eeeaff',
    fontWeight: '900',
    letterSpacing: 3,
    fontSize: 18
  },

  brand: {
    color: '#dddddd',
    fontWeight: '900',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 2
  },

  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 12
  },

  key: {
    width: 36,
    height: 34,
    backgroundColor: '#282735',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4
  },

  keyText: {
    color: '#b9b7c9',
    fontWeight: 'bold'
  },

  ab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },

  round: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center'
  },

  bottom: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8
  },

  hint: {
    color: '#e0dafa',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 8
  }

});
