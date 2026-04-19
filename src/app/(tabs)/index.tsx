import * as sentry from "@sentry/react-native";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const ChatsScreen = () => {
  return (
    <SafeAreaView>
      <Text>ChatsScreen</Text>
      <Button
        title="Test yzby!"
        onPress={() => sentry.captureException(new Error("First error"))}
      />
    </SafeAreaView>
  );
};

export default ChatsScreen;
