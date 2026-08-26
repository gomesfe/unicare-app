import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, TextInput, ScrollView, TouchableOpacity, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as LocalAuthentication from 'expo-local-authentication';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Button } from '@/src/components/ui/Button';
import { AppIcon, IconName } from '@/src/components/ui/AppIcon';
import { useAppStore } from '@/src/theme/useAppStore';
import UnicareLogo from '@/src/components/splash/UnicareLogo';

/**
 * Tela 2/14 — Login / Criar Conta (Módulo A)
 * Estilo moderno iOS com cores neutras limpas para modo claro e escuro.
 */
export default function LoginScreen() {
  const router = useRouter();
  const onboardingDone = useAppStore((s) => s.onboardingDone);
  const setUser = useAppStore((s) => s.setUser);

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [loading, setLoading] = useState(false);

  // Login Form
  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Signup Form
  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  // Biometria State
  const [hasBiometrics, setHasBiometrics] = useState(false);
  const [biometricTypeLabel, setBiometricTypeLabel] = useState('Biometria');
  const [biometricIcon, setBiometricIcon] = useState<IconName>('lock');

  const checkBiometrics = useCallback(async () => {
    try {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();

      if (compatible && enrolled) {
        setHasBiometrics(true);
        const types = await LocalAuthentication.supportedAuthenticationTypesAsync();

        if (Platform.OS === 'ios') {
          if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
            setBiometricTypeLabel('Entrar com Face ID');
            setBiometricIcon('face-id');
          } else if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
            setBiometricTypeLabel('Entrar com Touch ID');
            setBiometricIcon('fingerprint');
          } else {
            setBiometricTypeLabel('Entrar com Biometria');
            setBiometricIcon('fingerprint');
          }
        } else {
          // Android
          if (
            types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION) &&
            !types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)
          ) {
            setBiometricTypeLabel('Entrar com Reconhecimento Facial');
            setBiometricIcon('face-id');
          } else if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
            setBiometricTypeLabel('Entrar com Impressão Digital');
            setBiometricIcon('fingerprint');
          } else {
            setBiometricTypeLabel('Entrar com Biometria');
            setBiometricIcon('fingerprint');
          }
        }
      }
    } catch (e) {
      console.log('Erro ao verificar biometria:', e);
    }
  }, []);

  useEffect(() => {
    checkBiometrics();
  }, [checkBiometrics]);

  const handleBiometricAuth = useCallback(async () => {
    try {
      safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);

      const promptMsg =
        Platform.OS === 'ios'
          ? 'Use o Face ID para entrar no UniCare'
          : 'Toque no sensor biométrico para entrar no UniCare';

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: promptMsg,
        cancelLabel: 'Cancelar',
        fallbackLabel: 'Usar Senha',
        disableDeviceFallback: false,
      });

      if (result.success) {
        safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
        if (onboardingDone) {
          router.replace('/(tabs)/home');
        } else {
          router.push('/(onboarding)/consent');
        }
      }
    } catch (err) {
      console.log('Biometric error:', err);
    }
  }, [onboardingDone, router]);

  const handleLoginSubmit = useCallback(() => {
    if (!identifier.trim()) {
      Alert.alert('Campo Obrigatório', 'Por favor, informe seu CPF ou E-mail para entrar.');
      return;
    }
    if (!loginPassword.trim()) {
      Alert.alert('Campo Obrigatório', 'Por favor, digite sua senha.');
      return;
    }
    safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const isEmail = identifier.includes('@');
      const cleanName = isEmail ? identifier.split('@')[0] : 'Beneficiário';
      const formattedName = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
      setUser({
        name: formattedName,
        firstName: formattedName,
        email: isEmail ? identifier.trim() : undefined,
        cpf: !isEmail ? identifier.trim() : undefined,
      });
      if (onboardingDone) {
        router.replace('/(tabs)/home');
      } else {
        router.push('/(onboarding)/consent');
      }
    }, 400);
  }, [identifier, loginPassword, onboardingDone, setUser, router]);

  const handleSignupSubmit = useCallback(() => {
    if (!name.trim()) {
      Alert.alert('Campo Obrigatório', 'Por favor, digite seu nome completo.');
      return;
    }
    if (!email.trim() && !cpf.trim()) {
      Alert.alert('Campo Obrigatório', 'Por favor, informe seu e-mail e CPF.');
      return;
    }
    if (signupPassword.length < 4) {
      Alert.alert('Senha Curta', 'A senha deve ter pelo menos 4 caracteres.');
      return;
    }
    if (signupPassword !== confirmPassword) {
      Alert.alert('Senhas Diferentes', 'A confirmação de senha não coincide com a senha digitada.');
      return;
    }

    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({
        name: name.trim(),
        firstName: name.trim().split(' ')[0],
        email: email.trim(),
        cpf: cpf.trim(),
      });
      router.push('/(onboarding)/consent');
    }, 400);
  }, [name, email, cpf, signupPassword, confirmPassword, setUser, router]);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 48 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header Glass Brand */}
        <View className="items-center mb-6 pt-2">
          <View className="mb-2">
            <UnicareLogo width={200} color="#00995D" />
          </View>
          <Type variant="bodySmall" color="text-ink-500" className="mt-0.5">
            Sua saúde, entendida de verdade.
          </Type>
        </View>

        {/* iOS Segmented Control */}
        <View className="flex-row bg-slate-200/70 dark:bg-cardDark rounded-2xl p-1.5 mb-6 border border-slate-300/40 dark:border-slate-800">
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              safeHaptics.impact();
              setMode('login');
            }}
            className="flex-1 py-3 rounded-xl items-center justify-center bg-white dark:bg-slate-800 shadow-md shadow-black/10"
          >
            <Type
              weight="bold"
              color="text-ink-900 dark:text-white"
            >
              Entrar
            </Type>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              safeHaptics.impact();
              router.push('/(auth)/signup');
            }}
            className="flex-1 py-3 rounded-xl items-center justify-center bg-transparent"
          >
            <Type
              weight="medium"
              color="text-ink-500"
            >
              Criar conta
            </Type>
          </TouchableOpacity>
        </View>

        {/* FORMULÁRIO DINÂMICO */}
        <View className="gap-3.5">
          {mode === 'login' ? (
            /* ABA ENTRAR */
            <Animated.View entering={FadeInDown.duration(200)} className="gap-3.5">
              <IOSInputField
                label="CPF ou E-mail"
                placeholder="000.000.000-00 ou seu@email.com"
                value={identifier}
                onChangeText={setIdentifier}
                autoCapitalize="none"
                keyboardType="email-address"
              />

              <IOSInputField
                label="Senha"
                placeholder="••••••••"
                secureTextEntry={!showLoginPassword}
                value={loginPassword}
                onChangeText={setLoginPassword}
                rightIcon={showLoginPassword ? 'eye-off' : 'eye'}
                onRightIconPress={() => setShowLoginPassword((s) => !s)}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                className="self-end py-1"
                onPress={() =>
                  Alert.alert('Recuperação de Senha', 'Enviamos o link de redefinição de senha para seu e-mail cadastrado.')
                }
              >
                <Type variant="bodySmall" color="text-[#00995D] dark:text-[#B1D34B]" weight="semibold">
                  Esqueci minha senha
                </Type>
              </TouchableOpacity>

              <View className="mt-2 gap-3">
                <Button
                  label="Entrar na minha conta"
                  onPress={handleLoginSubmit}
                  loading={loading}
                />

                {hasBiometrics && (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={handleBiometricAuth}
                    className="flex-row items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-cardDark shadow-sm"
                  >
                    <AppIcon name={biometricIcon} size={22} color="#00995D" />
                    <Type weight="bold" color="text-[#005C40] dark:text-[#B1D34B]">
                      {biometricTypeLabel}
                    </Type>
                  </TouchableOpacity>
                )}
              </View>
            </Animated.View>
          ) : (
            /* ABA CRIAR CONTA */
            <Animated.View entering={FadeInDown.duration(200)} className="gap-3.5">
              <IOSInputField
                label="Nome completo"
                placeholder="Ex: Seu Nome Completo"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />

              <IOSInputField
                label="CPF (Apenas números)"
                placeholder="000.000.000-00"
                value={cpf}
                onChangeText={setCpf}
                keyboardType="numeric"
              />

              <IOSInputField
                label="E-mail"
                placeholder="seu.email@exemplo.com"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />

              <IOSInputField
                label="Criar Senha"
                placeholder="Mínimo 4 caracteres"
                secureTextEntry={!showSignupPassword}
                value={signupPassword}
                onChangeText={setSignupPassword}
                rightIcon={showSignupPassword ? 'eye-off' : 'eye'}
                onRightIconPress={() => setShowSignupPassword((s) => !s)}
              />

              <IOSInputField
                label="Confirmar Senha"
                placeholder="Digite a senha novamente"
                secureTextEntry={!showSignupPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />

              <View className="mt-2">
                <Button
                  label="Criar minha conta"
                  onPress={handleSignupSubmit}
                  loading={loading}
                />
              </View>
            </Animated.View>
          )}

          {/* Divisor Social */}
          <View className="flex-row items-center gap-3 my-2">
            <View className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
            <Type variant="caption" color="text-ink-400">ou continue com</Type>
            <View className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          </View>

          {/* Social Logins com Ícones Vetoriais */}
          <View className="flex-row gap-3">
            <View className="flex-1">
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
                  router.push('/(onboarding)/consent');
                }}
                className="flex-row items-center justify-center gap-2 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-cardDark shadow-sm"
              >
                <AppIcon name="google" size={18} color="#EA4335" />
                <Type weight="bold">Google</Type>
              </TouchableOpacity>
            </View>
            <View className="flex-1">
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  safeHaptics.impact(Haptics.ImpactFeedbackStyle.Medium);
                  router.push('/(onboarding)/consent');
                }}
                className="flex-row items-center justify-center gap-2 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-cardDark shadow-sm"
              >
                <AppIcon name="apple" size={18} color="#000000" />
                <Type weight="bold">Apple</Type>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Rodapé Seguro com Ícone Vetorial */}
        <View className="flex-row items-center justify-center gap-1.5 mt-8">
          <AppIcon name="lock" size={14} color="#94A3B8" />
          <Type variant="caption" color="text-ink-400">Ambiente protegido e criptografia de ponta a ponta</Type>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function IOSInputField({
  label,
  rightIcon,
  onRightIconPress,
  ...inputProps
}: { label: string; rightIcon?: IconName; onRightIconPress?: () => void } & React.ComponentProps<typeof TextInput>) {
  const inputRef = useRef<TextInput>(null);

  return (
    <View>
      <Type variant="caption" weight="bold" color="text-ink-700 dark:text-ink-300" className="mb-1 ml-1">
        {label}
      </Type>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => inputRef.current?.focus()}
        className="flex-row items-center border border-slate-200 dark:border-slate-800 rounded-2xl px-4 bg-white dark:bg-cardDark shadow-sm shadow-black/5"
        style={{ minHeight: 52 }}
      >
        <TextInput
          ref={inputRef}
          className="flex-1 text-ink-900 dark:text-white"
          placeholderTextColor="#9AA2A9"
          style={{ fontSize: 15, height: 50, paddingVertical: 8 }}
          {...inputProps}
        />
        {rightIcon && (
          <TouchableOpacity activeOpacity={0.7} onPress={onRightIconPress} className="py-2 pl-2">
            <AppIcon name={rightIcon} size={20} color="#64748B" />
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    </View>
  );
}
