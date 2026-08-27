import React from 'react';
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

export type IconName =
  | 'home'
  | 'score'
  | 'challenges'
  | 'profile'
  | 'heart'
  | 'heart-pulse'
  | 'sleep'
  | 'water'
  | 'mood'
  | 'exams'
  | 'medications'
  | 'pill'
  | 'card'
  | 'camera'
  | 'gallery'
  | 'image'
  | 'pdf'
  | 'settings'
  | 'checkin'
  | 'brain'
  | 'lungs'
  | 'digestive'
  | 'endocrine'
  | 'immune'
  | 'lock'
  | 'shield'
  | 'flame'
  | 'star'
  | 'face-id'
  | 'fingerprint'
  | 'sun'
  | 'moon'
  | 'logout'
  | 'add'
  | 'close'
  | 'arrow-up'
  | 'arrow-down'
  | 'arrow-back'
  | 'arrow-forward'
  | 'chevron-right'
  | 'chevron-left'
  | 'check'
  | 'check-circle'
  | 'alert'
  | 'warning'
  | 'info'
  | 'sparkles'
  | 'bulb'
  | 'gift'
  | 'medal'
  | 'trophy'
  | 'doctor'
  | 'trend-up'
  | 'trend-down'
  | 'share'
  | 'document'
  | 'folder'
  | 'clock'
  | 'food'
  | 'salad'
  | 'hospital'
  | 'fitness'
  | 'walk'
  | 'run'
  | 'footsteps'
  | 'mic'
  | 'mic-off'
  | 'videocam'
  | 'videocam-off'
  | 'call-end'
  | 'phone'
  | 'bell'
  | 'edit'
  | 'resize'
  | 'move'
  | 'google'
  | 'apple'
  | 'whatsapp'
  | 'eye'
  | 'eye-off'
  | 'qr-code'
  | 'smile-great'
  | 'smile-good'
  | 'smile-neutral'
  | 'smile-bad'
  | 'smile-terrible'
  | 'smile-angry'
  | 'mood-1'
  | 'mood-2'
  | 'mood-3'
  | 'mood-4'
  | 'mood-5';

interface AppIconProps {
  name: IconName;
  size?: number;
  color?: string;
  className?: string;
  style?: any;
}

export const AppIcon: React.FC<AppIconProps> = ({
  name,
  size = 20,
  color = '#005C40',
  className = '',
  style,
}) => {
  switch (name) {
    case 'home':
      return <Ionicons name="home-outline" size={size} color={color} className={className} style={style} />;
    case 'score':
      return <Ionicons name="stats-chart-outline" size={size} color={color} className={className} style={style} />;
    case 'challenges':
    case 'trophy':
      return <Ionicons name="trophy-outline" size={size} color={color} className={className} style={style} />;
    case 'profile':
      return <Ionicons name="person-outline" size={size} color={color} className={className} style={style} />;
    case 'heart':
      return <Ionicons name="heart-outline" size={size} color={color} className={className} style={style} />;
    case 'heart-pulse':
      return <MaterialCommunityIcons name="heart-pulse" size={size} color={color} className={className} style={style} />;
    case 'sleep':
    case 'moon':
      return <Ionicons name="moon-outline" size={size} color={color} className={className} style={style} />;
    case 'water':
      return <Ionicons name="water-outline" size={size} color={color} className={className} style={style} />;
    case 'mood':
      return <Ionicons name="happy-outline" size={size} color={color} className={className} style={style} />;
    case 'exams':
    case 'document':
      return <Ionicons name="document-text-outline" size={size} color={color} className={className} style={style} />;
    case 'medications':
    case 'pill':
      return <MaterialCommunityIcons name="pill" size={size} color={color} className={className} style={style} />;
    case 'card':
      return <Ionicons name="card-outline" size={size} color={color} className={className} style={style} />;
    case 'camera':
      return <Ionicons name="camera-outline" size={size} color={color} className={className} style={style} />;
    case 'gallery':
    case 'image':
      return <Ionicons name="image-outline" size={size} color={color} className={className} style={style} />;
    case 'pdf':
      return <Ionicons name="document-attach-outline" size={size} color={color} className={className} style={style} />;
    case 'settings':
      return <Ionicons name="settings-outline" size={size} color={color} className={className} style={style} />;
    case 'checkin':
      return <Ionicons name="chatbubble-ellipses-outline" size={size} color={color} className={className} style={style} />;
    case 'brain':
      return <MaterialCommunityIcons name="brain" size={size} color={color} className={className} style={style} />;
    case 'lungs':
      return <MaterialCommunityIcons name="lungs" size={size} color={color} className={className} style={style} />;
    case 'digestive':
      return <MaterialCommunityIcons name="stomach" size={size} color={color} className={className} style={style} />;
    case 'endocrine':
      return <Ionicons name="flash-outline" size={size} color={color} className={className} style={style} />;
    case 'immune':
    case 'shield':
      return <Ionicons name="shield-checkmark-outline" size={size} color={color} className={className} style={style} />;
    case 'lock':
      return <Ionicons name="lock-closed-outline" size={size} color={color} className={className} style={style} />;
    case 'flame':
      return <Ionicons name="flame-outline" size={size} color={color} className={className} style={style} />;
    case 'star':
      return <Ionicons name="star" size={size} color={color} className={className} style={style} />;
    case 'face-id':
      return <MaterialCommunityIcons name="face-recognition" size={size} color={color} className={className} style={style} />;
    case 'fingerprint':
      return <Ionicons name="finger-print-outline" size={size} color={color} className={className} style={style} />;
    case 'sun':
      return <Ionicons name="sunny-outline" size={size} color={color} className={className} style={style} />;
    case 'logout':
      return <Ionicons name="log-out-outline" size={size} color={color} className={className} style={style} />;
    case 'add':
      return <Ionicons name="add" size={size} color={color} className={className} style={style} />;
    case 'close':
      return <Ionicons name="close" size={size} color={color} className={className} style={style} />;
    case 'arrow-up':
      return <Ionicons name="arrow-up" size={size} color={color} className={className} style={style} />;
    case 'arrow-down':
      return <Ionicons name="arrow-down" size={size} color={color} className={className} style={style} />;
    case 'arrow-back':
      return <Ionicons name="arrow-back" size={size} color={color} className={className} style={style} />;
    case 'arrow-forward':
      return <Ionicons name="arrow-forward" size={size} color={color} className={className} style={style} />;
    case 'chevron-right':
      return <Ionicons name="chevron-forward" size={size} color={color} className={className} style={style} />;
    case 'chevron-left':
      return <Ionicons name="chevron-back" size={size} color={color} className={className} style={style} />;
    case 'check':
      return <Ionicons name="checkmark" size={size} color={color} className={className} style={style} />;
    case 'check-circle':
      return <Ionicons name="checkmark-circle" size={size} color={color} className={className} style={style} />;
    case 'alert':
    case 'warning':
      return <Ionicons name="warning-outline" size={size} color={color} className={className} style={style} />;
    case 'info':
      return <Ionicons name="information-circle-outline" size={size} color={color} className={className} style={style} />;
    case 'sparkles':
      return <Ionicons name="sparkles-outline" size={size} color={color} className={className} style={style} />;
    case 'bulb':
      return <Ionicons name="bulb-outline" size={size} color={color} className={className} style={style} />;
    case 'gift':
      return <Ionicons name="gift-outline" size={size} color={color} className={className} style={style} />;
    case 'medal':
      return <Ionicons name="ribbon-outline" size={size} color={color} className={className} style={style} />;
    case 'doctor':
      return <MaterialCommunityIcons name="doctor" size={size} color={color} className={className} style={style} />;
    case 'trend-up':
      return <Ionicons name="trending-up" size={size} color={color} className={className} style={style} />;
    case 'trend-down':
      return <Ionicons name="trending-down" size={size} color={color} className={className} style={style} />;
    case 'share':
      return <Ionicons name="share-outline" size={size} color={color} className={className} style={style} />;
    case 'folder':
      return <Ionicons name="folder-outline" size={size} color={color} className={className} style={style} />;
    case 'clock':
      return <Ionicons name="time-outline" size={size} color={color} className={className} style={style} />;
    case 'food':
    case 'salad':
      return <Ionicons name="nutrition-outline" size={size} color={color} className={className} style={style} />;
    case 'hospital':
      return <Ionicons name="business-outline" size={size} color={color} className={className} style={style} />;
    case 'fitness':
      return <Ionicons name="barbell-outline" size={size} color={color} className={className} style={style} />;
    case 'walk':
    case 'footsteps':
      return <Ionicons name="footsteps-outline" size={size} color={color} className={className} style={style} />;
    case 'run':
      return <Ionicons name="walk-outline" size={size} color={color} className={className} style={style} />;
    case 'mic':
      return <Ionicons name="mic-outline" size={size} color={color} className={className} style={style} />;
    case 'mic-off':
      return <Ionicons name="mic-off-outline" size={size} color={color} className={className} style={style} />;
    case 'videocam':
      return <Ionicons name="videocam-outline" size={size} color={color} className={className} style={style} />;
    case 'videocam-off':
      return <Ionicons name="videocam-off-outline" size={size} color={color} className={className} style={style} />;
    case 'call-end':
      return <MaterialCommunityIcons name="phone-hangup" size={size} color={color} className={className} style={style} />;
    case 'phone':
      return <Ionicons name="call-outline" size={size} color={color} className={className} style={style} />;
    case 'bell':
      return <Ionicons name="notifications-outline" size={size} color={color} className={className} style={style} />;
    case 'edit':
      return <Ionicons name="pencil-outline" size={size} color={color} className={className} style={style} />;
    case 'resize':
      return <MaterialCommunityIcons name="resize-bottom-right" size={size} color={color} className={className} style={style} />;
    case 'move':
      return <MaterialCommunityIcons name="arrow-all" size={size} color={color} className={className} style={style} />;
    case 'google':
      return <MaterialCommunityIcons name="google" size={size} color={color} className={className} style={style} />;
    case 'apple':
      return <Ionicons name="logo-apple" size={size} color={color} className={className} style={style} />;
    case 'whatsapp':
      return <Ionicons name="logo-whatsapp" size={size} color={color} className={className} style={style} />;
    case 'eye':
      return <Ionicons name="eye-outline" size={size} color={color} className={className} style={style} />;
    case 'eye-off':
      return <Ionicons name="eye-off-outline" size={size} color={color} className={className} style={style} />;
    case 'qr-code':
      return <Ionicons name="qr-code-outline" size={size} color={color} className={className} style={style} />;
    case 'mood-1':
    case 'smile-terrible':
      return <MaterialCommunityIcons name="emoticon-sad-outline" size={size} color={color} className={className} style={style} />;
    case 'mood-2':
    case 'smile-bad':
      return <MaterialCommunityIcons name="emoticon-neutral-outline" size={size} color={color} className={className} style={style} />;
    case 'mood-3':
    case 'smile-neutral':
      return <MaterialCommunityIcons name="emoticon-neutral-outline" size={size} color={color} className={className} style={style} />;
    case 'mood-4':
    case 'smile-good':
      return <MaterialCommunityIcons name="emoticon-happy-outline" size={size} color={color} className={className} style={style} />;
    case 'mood-5':
    case 'smile-great':
      return <MaterialCommunityIcons name="emoticon-excited-outline" size={size} color={color} className={className} style={style} />;
    case 'smile-angry':
      return <Ionicons name="flame-outline" size={size} color={color} className={className} style={style} />;
    default:
      return <Feather name="help-circle" size={size} color={color} className={className} style={style} />;
  }
};

export default AppIcon;
