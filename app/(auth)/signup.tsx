import React, { useState, useRef } from 'react';
import { View, TextInput, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { safeHaptics } from '@/src/utils/haptics';
import { Type } from '@/src/components/ui/Type';
import { Button } from '@/src/components/ui/Button';
import { AppIcon, IconName } from '@/src/components/ui/AppIcon';
import { useAppStore } from '@/src/theme/useAppStore';
import UnicareLogo from '@/src/components/splash/UnicareLogo';

/**
 * Tela de Cadastro / Criar Conta (Módulo A)
 * Criação de conta individual com campos essenciais e fluxo integrado de onboarding.
 */
export default function SignupScreen() {
  const router = useRouter();
  const setUser = useAppStore((s) => s.setUser);

  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [unimedCard, setUnimedCard] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Formatação simples de CPF
  const formatCPF = React.useCallback((text: string) => {
    const raw = text.replace(/\D/g, '').slice(0, 11);
    if (raw.length <= 3) return raw;
    if (raw.length <= 6) return `${raw.slice(0, 3)}.${raw.slice(3)}`;
    if (raw.length <= 9) return `${raw.slice(0, 3)}.${raw.slice(3, 6)}.${raw.slice(6)}`;
    return `${raw.slice(0, 3)}.${raw.slice(3, 6)}.${raw.slice(6, 9)}-${raw.slice(9)}`;
  }, []);

  const handleCpfChange = React.useCallback((text: string) => {
    setCpf(formatCPF(text));
  }, [formatCPF]);

  const handleSignup = React.useCallback(() => {
    if (!name.trim()) {
      Alert.alert('Campo Obrigatório', 'Por favor, informe seu nome completo.');
      return;
    }
    if (!cpf.trim() || cpf.replace(/\D/g, '').length < 11) {
      Alert.alert('CPF Inválido', 'Por favor, digite um CPF válido com 11 dígitos.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('E-mail Inválido', 'Por favor, informe um e-mail válido.');
      return;
    }
    if (password.length < 4) {
      Alert.alert('Senha Curta', 'A senha deve ter pelo menos 4 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Senhas Diferentes', 'A confirmação de senha não coincide com a senha digitada.');
      return;
    }

    safeHaptics.notification(Haptics.NotificationFeedbackType.Success);
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const cleanName = name.trim();
      const firstName = cleanName.split(' ')[0];
      setUser({
        name: cleanName,
        firstName,
        email: email.trim(),
        cpf: cpf.trim(),
        unimedCardNumber: unimedCard.trim() || undefined,
        planName: 'Unimed Nacional',
      });
      router.push('/(onboarding)/consent');
    }, 350);
  }, [name, cpf, email, password, confirmPassword, unimedCard, setUser, router]);

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-backgroundDark">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 20, paddingBottom: 48 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="items-center mb-6">
          <View className="mb-3">
            <UnicareLogo width={190} color="#00995D" />
          </View>
          <Type variant="h2" weight="bold">Criar sua Conta</Type>
          <Type variant="bodySmall" color="text-ink-500" className="mt-1 text-center">
            Cadastre-se para traduzir seus exames e cuidar da sua saúde com inteligência artificial.
          </Type>
        </View>

        {/* Formulário */}
        <View className="gap-3.5">
          <InputField
            label="Nome completo *"
            placeholder="Ex: João da Silva"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />

          <InputField
            label="CPF *"
            placeholder="000.000.000-00"
            value={cpf}
            onChangeText={handleCpfChange}
            keyboardType="numeric"
            maxLength={14}
          />

          <InputField
            label="E-mail *"
            placeholder="seu.email@exemplo.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <InputField
            label="Número da Carteirinha Unimed (opcional)"
            placeholder="0000 0000 000000 00 0"
            value={unimedCard}
            onChangeText={setUnimedCard}
            keyboardType="numeric"
          />

          <InputField
            label="Senha *"
            placeholder="Mínimo 4 caracteres"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            rightIcon={showPassword ? 'eye-off' : 'eye'}
            onRightIconPress={() => setShowPassword((s) => !s)}
          />

          <InputField
            label="Confirmar Senha *"
            placeholder="Digite a senha novamente"
            secureTextEntry={!showPassword}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <View className="mt-3">
            <Button
              label="Criar minha conta"
              onPress={handleSignup}
              loading={loading}
            />
          </View>

          {/* Alternar para Login */}
          <View className="flex-row items-center justify-center gap-1.5 mt-3">
            <Type variant="bodySmall" color="text-ink-500">Já possui uma conta?</Type>
            <TouchableOpacity activeOpacity={0.7} onPress={() => router.push('/(auth)/login')}>
              <Type variant="bodySmall" color="text-[#00995D] dark:text-[#B1D34B]" weight="bold">
                Entrar
              </Type>
            </TouchableOpacity>
          </View>

          {/* Divisor Social */}
          <View className="flex-row items-center gap-3 my-2">
            <View className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
            <Type variant="caption" color="text-ink-400">ou cadastre-se com</Type>
            <View className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          </View>

          {/* Social Logins */}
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

        {/* Rodapé Seguro */}
        <View className="flex-row items-center justify-center gap-1.5 mt-8">
          <AppIcon name="lock" size={14} color="#94A3B8" />
          <Type variant="caption" color="text-ink-400">Ambiente protegido e dados seguros conforme a LGPD</Type>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InputField({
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
