import { StyleSheet, Text, View } from 'react-native';

type HeaderProps = {
    nome: string;
    slogan: string;
};

export default function Header({ nome, slogan }: HeaderProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>
                {nome}
            </Text>
            <Text style={styles.subtitulo}>
                {slogan}
            </Text>
        </View>
    );

}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1D4ED8',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitulo: {
    fontSize: 14,
    color: '#DBEAFE',
    marginTop: 8,
    textAlign: 'center',
  },
});




