import Service from '@/components/empresa/Service';
import { ScrollView, StyleSheet, Text } from 'react-native';

const servicos = [
    {
        id: 1,
        titulo: 'Desenvolvimento de Sistemas',
        descricao: 'Sistemas personalizados para atender às necessidades do seu negócio.',
        preco: 1500
    },
    {
        id: 2,
        titulo: 'Consultoria em TI',
        descricao: 'Orientação especializada para otimizar seus processos de tecnologia.',
        preco: 800
},
{
    id: 3,
    titulo: 'Suporte Técnico',
    descricao: 'Assistência técnica para garantir o bom funcionamento dos seus sistemas.',
    preco: 500
},
{
    id: 4,
    titulo: 'Desenvolvimento Web',
    descricao: 'Criação de sites e aplicações web responsivas e modernas.',
    preco: 1200
}
]

export default function ExemploMaps() {
    return (
        <ScrollView style={styles.container}>
            {/* <Header /> */}
            <Text style={styles.secao}>
                Nossos Serviços
            </Text>
 
            {servicos.map((servico) => (
                <Service
                    key={servico.id}
                    titulo ={servico.titulo}
                    descricao={servico.descricao}
                    preco={servico.preco}
                />
            ))}

        </ScrollView>
    );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 20,
  },
  conteudo: {
    padding: 20,
  },
  secao: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 28,
    padding: 20,
    flex: 1,
    textAlign: 'center',
  },
});
