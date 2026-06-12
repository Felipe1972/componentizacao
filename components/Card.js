import {View, Image, Text, StyleSheet} from 'react-native';
export default function Card({nome, imagem}) {
	return (
		<View style={styles.card}>
		    <Image
			    source={{  uri: imagem  }}
			    style={styles.imagem}
            />
            <Text style={styles.nome}>
                {nome}
            </Text>

	</View>
    );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
  
    imagem: {
      width: 200,
      height: 200
    }
  });
  