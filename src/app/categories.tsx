import Ionicons from '@react-native-vector-icons/ionicons';
import {
	Modal,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from 'react-native';

const catyegories = () => {
	return (
		<View>
			<TouchableOpacity style={styles.addCategoryBtn}>
				<Ionicons name="open" size={25} color="#ffffff" />
			</TouchableOpacity>
			<TouchableOpacity style={styles.chooseCategoryBtn}>
				<Ionicons name="add" size={25} color="#ffffff" />
				<Text style={{ color: '#ffffff' }}>Choose new</Text>
			</TouchableOpacity>

			<Modal visible={false}>
				<TextInput placeholder="front" />
				<TextInput placeholder="front" />
				<TextInput placeholder="front" />
			</Modal>
		</View>
	);
};

export default catyegories;

const styles = StyleSheet.create({
	addCategoryBtn: {
		backgroundColor: 'red',
		borderRadius: 50,
		padding: 5,
		width: 50,
		alignItems: 'center',
		justifyContent: 'center',
		height: 50,
		alignSelf: 'center',
	},
	chooseCategoryBtn: {
		backgroundColor: '#2b4281',
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		borderRadius: 5,
		padding: 10,
		gap: 4,
	},
});
