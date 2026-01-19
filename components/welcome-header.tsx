import { useColorScheme } from '@/hooks/use-color-scheme';
import { StyleSheet, Text, View } from 'react-native';

interface WelcomeHeaderProps {
  userName: string;
  subtitle: string;
}

export const WelcomeHeader = ({ userName, subtitle }: WelcomeHeaderProps) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={[styles.header, isDark && styles.headerDark]}>
      <View>
        <Text style={[styles.welcomeText, isDark && styles.welcomeTextDark]}>
          Hello, {userName}
        </Text>
        <Text style={[styles.subtitle, isDark && styles.subtitleDark]}>{subtitle}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerDark: {
    backgroundColor: '#1a1a1a',
    borderBottomColor: '#333',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  welcomeTextDark: {
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  subtitleDark: {
    color: '#999',
  },
});
