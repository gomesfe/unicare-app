import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, KeyboardTypeOptions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

export interface InputFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  mask?: 'cpf' | 'date' | 'phone';
  error?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  className?: string;
  accessibilityLabel?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChangeText,
  placeholder = '',
  secureTextEntry = false,
  keyboardType = 'default',
  mask,
  error,
  icon,
  rightIcon,
  onRightIconPress,
  className = '',
  accessibilityLabel,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecureVisible, setIsSecureVisible] = useState(!secureTextEntry);
  const focusProgress = useSharedValue(0);

  const applyMask = (text: string) => {
    let cleaned = text.replace(/\D/g, '');
    
    if (mask === 'cpf') {
      if (cleaned.length <= 11) {
        cleaned = cleaned.replace(/(\d{3})(\d)/, '$1.$2');
        cleaned = cleaned.replace(/(\d{3})(\d)/, '$1.$2');
        cleaned = cleaned.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      }
      return cleaned;
    }
    if (mask === 'date') {
      if (cleaned.length <= 8) {
        cleaned = cleaned.replace(/(\d{2})(\d)/, '$1/$2');
        cleaned = cleaned.replace(/(\d{2})(\d)/, '$1/$2');
      }
      return cleaned;
    }
    if (mask === 'phone') {
      if (cleaned.length <= 11) {
        cleaned = cleaned.replace(/(\d{2})(\d)/, '($1) $2');
        cleaned = cleaned.replace(/(\d{4,5})(\d{4})$/, '$1-$2');
      }
      return cleaned;
    }
    return text;
  };

  const handleChangeText = (text: string) => {
    if (mask) {
      onChangeText(applyMask(text));
    } else {
      onChangeText(text);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
    focusProgress.value = withTiming(1, { duration: 200 });
  };

  const handleBlur = () => {
    setIsFocused(false);
    focusProgress.value = withTiming(0, { duration: 200 });
  };

  const animatedBorderStyle = useAnimatedStyle(() => {
    return {
      borderColor: focusProgress.value > 0.5 
        ? '#00995D' 
        : error 
          ? '#EF4444' 
          : 'transparent',
      borderWidth: focusProgress.value > 0.5 ? 2 : 1,
    };
  });

  return (
    <View className={`w-full mb-4 ${className}`}>
      <Text className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1.5 ml-1 font-inter">
        {label}
      </Text>
      
      <Animated.View 
        className={`flex-row items-center bg-gray-50 dark:bg-gray-800 rounded-2xl px-4 h-14 ${!isFocused && !error ? 'border border-gray-200 dark:border-gray-700' : ''}`}
        style={[isFocused || error ? animatedBorderStyle : {}]}
      >
        {icon && <View className="mr-3">{icon}</View>}
        
        <TextInput
          value={value}
          onChangeText={handleChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secureTextEntry && !isSecureVisible}
          keyboardType={keyboardType}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="flex-1 text-base text-gray-900 dark:text-white font-inter h-full"
          accessibilityLabel={accessibilityLabel || label}
        />
        
        {secureTextEntry && (
          <Pressable 
            onPress={() => setIsSecureVisible(!isSecureVisible)}
            className="p-2"
            accessibilityRole="button"
            accessibilityLabel={isSecureVisible ? "Ocultar senha" : "Mostrar senha"}
          >
            <Text className="text-xs text-primary font-medium font-inter">{isSecureVisible ? 'Ocultar' : 'Mostrar'}</Text>
          </Pressable>
        )}

        {rightIcon && !secureTextEntry && (
          <Pressable onPress={onRightIconPress} className="p-2">
            {rightIcon}
          </Pressable>
        )}
      </Animated.View>
      
      {error && (
        <Text className="text-red-500 text-xs mt-1.5 ml-1 font-medium font-inter">{error}</Text>
      )}
    </View>
  );
};

export default InputField;
