import {StyleSheet, Text, View} from 'react-native';

export default function Footer() {
    return (
            <Text style={styles.texto}>
                © 2023 TypeQuest. Todos os direitos reservados.
            </Text>
    );
}

const styles = StyleSheet.create({
  texto: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 32,
    marginBottom: 16,
  },
});