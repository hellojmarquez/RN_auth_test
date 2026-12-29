import GoogleLogo from '@/components/ui/GoogleLogo';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { auth } from '../../api/db';

GoogleSignin.configure({
	webClientId: process.envEXPO_PUBLIC_GOOGLE_ID_WEB_CLIENT,
});

export default function Login() {
	const LoginWithGoogle = async () => {
		await GoogleSignin.hasPlayServices();
		const result = await GoogleSignin.signIn();
		if (result.type !== 'success') return;
		const credentials = GoogleAuthProvider.credential(result.data.idToken);
		await signInWithCredential(auth, credentials);
	};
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
				onPress={LoginWithGoogle}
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
