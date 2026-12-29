import GoogleLogo from '@/components/ui/GoogleLogo';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Login() {
	return (
		<View
			style={{
				flex: 1,
				padding: 20,
				alignItems: 'center',
				justifyContent: 'center',
				flexDirection: 'row',
			}}
		>
			<Pressable
				style={({ pressed }) => [
					styles.button,
					pressed && styles.buttonPressed,
				]}
			>
				<GoogleLogo size={20} />
				<Text style={styles.btnText}>Iniciar sesion con google</Text>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	button: {
		flexDirection: 'row',
		gap: 10,
		backgroundColor: '#fff',
		paddingVertical: 12,
		paddingHorizontal: 20,
		borderRadius: 10,
		alignItems: 'center',
		justifyContent: 'center',
		flex: 1,
	},
	buttonPressed: {
		opacity: 0.7,
		transform: [{ scale: 0.97 }],
	},
	btnText: {
		fontWeight: 'bold',
		fontSize: 20,
	},
});
