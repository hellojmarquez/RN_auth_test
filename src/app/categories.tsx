import useCategoriesStore from '@/store/categoriesStore';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useState } from 'react';
import {
	Modal,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from 'react-native';

const categories = () => {
	const [openModal, setOpenModal] = useState(false);
	const [front, setFront] = useState('');
	const [back, setBack] = useState('');
	const [details, setDetails] = useState('');
	const { data, modalLoading, modalError, addCategory } = useCategoriesStore();
	const handleModal = () => {
		setOpenModal(!openModal);
	};
	const handleAdd = () => {
		if (!front.trim() || !back.trim() || !details.trim()) {
			return alert('faltan campos');
		}
		addCategory({ front, back, details: { details } });
		setFront('');
		setBack('');
		setDetails('');
		alert('bien');
		handleModal();
	};
	return (
		<View style={{ padding: 20, gap: 10 }}>
			<TouchableOpacity style={styles.addCategoryBtn} onPress={handleModal}>
				<Ionicons name="open" size={25} color="#ffffff" />
			</TouchableOpacity>
			{data.length == 0 ? (
				<Text
					style={{
						textAlign: 'center',
						padding: 10,
					}}
				>
					No hay datos
				</Text>
			) : (
				<View style={{ gap: 5 }}>
					{data.map((e, i) => (
						<Text
							style={{ backgroundColor: '#fff', padding: 10, borderRadius: 10 }}
							key={i}
						>
							{e.front}
						</Text>
					))}
				</View>
			)}
			<TouchableOpacity style={styles.blueBtn}>
				<Ionicons name="add" size={25} color="#ffffff" />
				<Text style={{ color: '#ffffff' }}>Choose new</Text>
			</TouchableOpacity>

			<Modal visible={openModal} style={styles.modal}>
				<TouchableOpacity style={styles.closeModalBtn} onPress={handleModal}>
					<Ionicons name="close" size={25} color="#1d1d1d" />
				</TouchableOpacity>
				<Text style={styles.modatTitle}>Add item</Text>
				<TextInput
					onChangeText={value => setFront(value)}
					style={styles.modalInput}
					placeholder="Front"
				/>
				<TextInput
					onChangeText={value => setBack(value)}
					style={styles.modalInput}
					placeholder="Back"
				/>
				<TextInput
					onChangeText={value => setDetails(value)}
					style={styles.modalInput}
					placeholder="Details"
				/>
				<TouchableOpacity onPress={handleAdd} style={styles.blueBtn}>
					<Ionicons name="add" size={25} color="#ffffff" />
					<Text style={{ color: '#ffffff' }}>Add</Text>
				</TouchableOpacity>
			</Modal>
		</View>
	);
};

export default categories;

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
	blueBtn: {
		backgroundColor: '#2b4281',
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		borderRadius: 5,
		padding: 10,
		gap: 4,
	},
	modal: {
		padding: 10,
	},
	closeModalBtn: {
		alignSelf: 'flex-end',
	},
	modatTitle: {
		textAlign: 'center',
		fontSize: 20,
		color: '#2b4281',
	},
	modalInput: {
		borderBottomWidth: 0.5,
		borderBottomColor: '#1d1d1d',
		marginBottom: 20,
	},
});
