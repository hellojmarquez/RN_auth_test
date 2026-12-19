import { TABS, TimerMode } from '@/constants/Timer';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type HeaderProps = {
	currentTab: TimerMode;
	setCurrentTab: (tab: TimerMode) => void;
	settime: (time: number) => void;
};
const Header = ({ currentTab, setCurrentTab, settime }: HeaderProps) => {
	const handlePress = (item: TimerMode, index: number) => {
		const newTime = index == 0 ? 25 : index == 1 ? 5 : 15;
		settime(newTime * 60);
		setCurrentTab(item);
		console.log(item);
	};
	return (
		<View style={style.contaner}>
			<View style={{ flexDirection: 'row', columnGap: 10 }}>
				<Text style={{ fontSize: 30 }}>{currentTab}</Text>
			</View>
			<View style={{ flexDirection: 'row' }}>
				{TABS.map((item, index) => (
					<TouchableOpacity
						key={item.mode}
						onPress={() => handlePress(item.mode, index)}
						style={[style.items, item.mode == currentTab && { borderWidth: 1 }]}
					>
						<Text>{item.label}</Text>
					</TouchableOpacity>
				))}
			</View>
		</View>
	);
};

const style = StyleSheet.create({
	contaner: {
		flexDirection: 'column',
		width: '90%',
		justifyContent: 'space-between',
	},
	items: {
		paddingHorizontal: 20,
		paddingVertical: 10,
	},
});

export default Header;
