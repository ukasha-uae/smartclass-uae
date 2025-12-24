import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        <View className="p-4">
          <Text className="text-3xl font-bold text-gray-900 mb-2">
            مرحباً بك في SmartClass UAE
          </Text>
          <Text className="text-xl font-semibold text-gray-800 mb-6">
            Welcome to SmartClass UAE
          </Text>

          {/* Quick Stats */}
          <View className="flex-row justify-between mb-6">
            <View className="bg-primary-50 p-4 rounded-xl flex-1 mr-2">
              <Text className="text-primary-700 text-2xl font-bold">12</Text>
              <Text className="text-primary-600 text-sm">Lessons Completed</Text>
            </View>
            <View className="bg-secondary-50 p-4 rounded-xl flex-1 ml-2">
              <Text className="text-secondary-700 text-2xl font-bold">850</Text>
              <Text className="text-secondary-600 text-sm">Arena Points</Text>
            </View>
          </View>

          {/* Features */}
          <Text className="text-xl font-semibold text-gray-900 mb-4">
            Explore Features
          </Text>
          
          <View className="bg-gradient-to-r from-primary-500 to-primary-600 p-6 rounded-xl mb-4">
            <Text className="text-white text-lg font-bold mb-2">
              🎮 Arena Challenge
            </Text>
            <Text className="text-white/90">
              Compete with students across UAE in real-time quizzes
            </Text>
          </View>

          <View className="bg-gradient-to-r from-secondary-500 to-secondary-600 p-6 rounded-xl mb-4">
            <Text className="text-white text-lg font-bold mb-2">
              🔬 Virtual Labs
            </Text>
            <Text className="text-white/90">
              Experience science and maths through interactive experiments
            </Text>
          </View>

          <View className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl mb-4">
            <Text className="text-white text-lg font-bold mb-2">
              🤖 AI Teacher
            </Text>
            <Text className="text-white/90">
              Get personalized help from your intelligent learning assistant
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
