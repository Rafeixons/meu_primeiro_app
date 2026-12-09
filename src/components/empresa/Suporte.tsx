import {StyleSheet, Text, View, Image} from 'react-native';

export default function Suporte() {
    return (
        <View style={styles.card}>
            
            <Image style={styles.logo} 
            source={require('@/assets/images/logo_suporte.png')} 
            />
            <Text style={styles.titulo}>
                Suporte Técnico
            </Text>
            <Text style={styles.descricao}>
                Oferecemos suporte técnico especializado para garantir que seus sistemas e dispositivos funcionem de maneira eficiente. Nossa equipe está pronta para resolver problemas, realizar manutenção e fornecer assistência técnica sempre que necessário.
            </Text>
        </View>
    );
}


const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 60,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
    flex: 1,
    textAlign: 'center',
  },
descricao: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 23,
  },
  logo:{
    flex: 1,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 16,
        width: 150,
        height: 150,
    },
});