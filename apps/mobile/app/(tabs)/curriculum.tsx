import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CurriculumScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 p-4">
        <Text className="text-2xl font-bold text-gray-900 mb-4">
          My Curriculum
        </Text>
        <Text className="text-gray-600">
          Select and explore your educational path
        </Text>
      </View>
    </SafeAreaView>
  );
}
