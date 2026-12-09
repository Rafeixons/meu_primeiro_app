import { Image, StyleSheet, Text, View } from 'react-native';

type ServiceProps = {
  titulo: string;
  descricao: string;
  preco: number;
};




export default function Service(props:ServiceProps) {
    return (
        <View style={styles.card}>
          <Image style={styles.logo} 
            // source={require('@\\assets\\images\\logo.png')} 
            source={require('@/assets/images/logo.png')} 
            />
            <Text style={styles.titulo}>
                {props.titulo}
            </Text>
            <Text style={styles.descricao}>
                {props.descricao}
            </Text>
            <Text >
                R$ {props.preco.toFixed(2)}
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