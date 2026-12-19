import { Text, View } from 'react-native';

type TimerProps = {
	time: number;
};
const Timer = ({ time }: TimerProps) => {
	const formatedText = `${Math.floor(time / 60)
		.toString()
		.padStart(2, '0')}:${(time % 60).toString().padStart(2, '0')}`;
	return (
		<View>
			<Text style={{ fontSize: 30 }}>{formatedText}</Text>
		</View>
	);
};

export default Timer;
