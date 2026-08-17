import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { apiService } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';

export function LoginScreen({ navigation }) {
  const { login } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFillDemo = () => {
    setEmail('explorer@indonesia-travel.id');
    setPassword('Password123!');
    Toast.show({
      type: 'info',
      text1: 'Akun Demo Diisi',
      text2: 'Tekan tombol Masuk untuk melanjutkan.',
    });
  };

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Input Tidak Lengkap',
        text2: 'Mohon isi email dan kata sandi Anda.',
      });
      return;
    }

    try {
      setLoading(true);
      const res = await apiService.login(email.trim(), password);

      if (res.success && res.data) {
        const { user, token } = res.data;
        await login(user, token, user.favorites || []);

        Toast.show({
          type: 'success',
          text1: 'Berhasil Masuk',
          text2: `Selamat datang, ${user.name}!`,
        });

        if (!user.preferences?.categories?.length && !user.preferences?.regions?.length) {
          navigation.navigate('Onboarding');
        } else {
          navigation.navigate('MainTabs');
        }
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Login Gagal',
        text2: error.message || 'Periksa kembali email dan kata sandi Anda.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoBadgeText}>NG</Text>
            </View>
            <Text style={styles.title}>Masuk ke Akun</Text>
            <Text style={styles.subtitle}>
              Nikmati panduan personalisasi destinasi wisata & budaya Nusantara.
            </Text>
          </View>

          {/* Quick Demo Button */}
          <TouchableOpacity
            style={styles.demoButton}
            onPress={handleFillDemo}
            activeOpacity={0.8}
          >
            <Text style={styles.demoButtonText}>⚡ Gunakan Akun Demo</Text>
          </TouchableOpacity>

          {/* Form */}
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Alamat Email</Text>
              <TextInput
                style={styles.input}
                placeholder="nama@email.com"
                placeholderTextColor="#94a3b8"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Kata Sandi</Text>
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#94a3b8"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#ffffff" />
              ) : (
                <Text style={styles.submitButtonText}>Masuk</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Footer Register Link */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Belum memiliki akun? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerLinkText}>Daftar Sekarang</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.guestLink}
            onPress={() => navigation.navigate('MainTabs')}
          >
            <Text style={styles.guestLinkText}>Lanjutkan sebagai Tamu</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    padding: 24,
    justifyContent: 'center',
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoBadgeText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 18,
  },
  demoButton: {
    backgroundColor: '#f8fafc',
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    marginBottom: 20,
  },
  demoButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0f172a',
  },
  formContainer: {
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 13,
    color: '#0f172a',
  },
  submitButton: {
    backgroundColor: '#0f172a',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  footerText: {
    fontSize: 13,
    color: '#64748b',
  },
  registerLinkText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  guestLink: {
    alignItems: 'center',
    marginTop: 16,
  },
  guestLinkText: {
    fontSize: 12,
    color: '#94a3b8',
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;
