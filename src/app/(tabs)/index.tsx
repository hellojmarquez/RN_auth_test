import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
	return (
		<SafeAreaView style={[styles.safeArea]}>
			<StatusBar style="auto" />
			<Link href="/categories">Leer más</Link>

			<Text>Hola</Text>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		paddingHorizontal: Spacing.four,
		alignItems: 'center',
		gap: Spacing.three,
		paddingBottom: BottomTabInset + Spacing.three,
		maxWidth: MaxContentWidth,
	},
	code: {
		textTransform: 'uppercase',
		fontSize: 30,
		fontWeight: '700',
	},
	btn: {
		backgroundColor: 'black',
		width: '100%',
		padding: 10,
		borderRadius: 10,
		alignItems: 'center',
	},
});
