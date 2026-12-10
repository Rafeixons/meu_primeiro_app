import { StyleSheet, Text } from 'react-native';

export default function Footer() {
    return (
            <Text style={styles.texto}>
                © 2026 FitTech. Todos os direitos reservados.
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