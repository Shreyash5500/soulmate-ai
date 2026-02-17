// src/data/avatars3D.ts
// 3D Avatar Customization Options

export const AVATAR_3D_OPTIONS = {
  // Face shapes/bases
  faceShape: [
    { id: 'round', name: 'Round' },
    { id: 'oval', name: 'Oval' },
    { id: 'square', name: 'Square' },
    { id: 'heart', name: 'Heart' },
  ],

  // Hairstyles
  hairStyle: [
    { id: 'short', name: 'Short' },
    { id: 'long', name: 'Long' },
    { id: 'curly', name: 'Curly' },
    { id: 'wavy', name: 'Wavy' },
    { id: 'afro', name: 'Afro' },
    { id: 'bob', name: 'Bob' },
    { id: 'mohawk', name: 'Mohawk' },
    { id: 'bald', name: 'Bald' },
  ],

  // Hair colors
  hairColor: [
    { id: 'black', name: 'Black', color: '#1a1a1a' },
    { id: 'brown', name: 'Brown', color: '#8b6f47' },
    { id: 'blonde', name: 'Blonde', color: '#ffd700' },
    { id: 'red', name: 'Red', color: '#dc143c' },
    { id: 'purple', name: 'Purple', color: '#9370db' },
    { id: 'blue', name: 'Blue', color: '#4169e1' },
    { id: 'pink', name: 'Pink', color: '#ff69b4' },
    { id: 'green', name: 'Green', color: '#32cd32' },
  ],

  // Skin tones
  skinTone: [
    { id: 'pale', name: 'Pale', color: '#fdbcb4' },
    { id: 'fair', name: 'Fair', color: '#f4a460' },
    { id: 'medium', name: 'Medium', color: '#d2691e' },
    { id: 'tan', name: 'Tan', color: '#a0522d' },
    { id: 'dark', name: 'Dark', color: '#8b4513' },
  ],

  // Eye styles
  eyeStyle: [
    { id: 'round', name: 'Round' },
    { id: 'almond', name: 'Almond' },
    { id: 'monolid', name: 'Monolid' },
    { id: 'wide', name: 'Wide' },
    { id: 'hooded', name: 'Hooded' },
    { id: 'surprised', name: 'Surprised' },
  ],

  // Eye colors
  eyeColor: [
    { id: 'brown', name: 'Brown', color: '#8b4513' },
    { id: 'blue', name: 'Blue', color: '#4169e1' },
    { id: 'green', name: 'Green', color: '#32cd32' },
    { id: 'hazel', name: 'Hazel', color: '#cd853f' },
    { id: 'gray', name: 'Gray', color: '#a9a9a9' },
    { id: 'purple', name: 'Purple', color: '#9370db' },
  ],

  // Nose styles
  noseStyle: [
    { id: 'button', name: 'Button' },
    { id: 'pointed', name: 'Pointed' },
    { id: 'round', name: 'Round' },
    { id: 'wide', name: 'Wide' },
    { id: 'straight', name: 'Straight' },
  ],

  // Mouth styles
  mouthStyle: [
    { id: 'smile', name: 'Smile' },
    { id: 'grin', name: 'Grin' },
    { id: 'neutral', name: 'Neutral' },
    { id: 'laughing', name: 'Laughing' },
    { id: 'tongue', name: 'Tongue Out' },
    { id: 'surprised', name: 'Surprised' },
    { id: 'sad', name: 'Sad' },
  ],

  // Mouth colors (lips)
  mouthColor: [
    { id: 'nude', name: 'Nude', color: '#daa520' },
    { id: 'pink', name: 'Pink', color: '#ff69b4' },
    { id: 'red', name: 'Red', color: '#dc143c' },
    { id: 'purple', name: 'Purple', color: '#9370db' },
    { id: 'orange', name: 'Orange', color: '#ff8c00' },
  ],

  // Accessories
  accessories: [
    { id: 'none', name: 'None' },
    { id: 'glasses', name: 'Glasses' },
    { id: 'sunglasses', name: 'Sunglasses' },
    { id: 'eye-patch', name: 'Eye Patch' },
    { id: 'monocle', name: 'Monocle' },
    { id: 'mask', name: 'Mask' },
    { id: 'face-paint', name: 'Face Paint' },
    { id: 'crown', name: 'Crown' },
  ],

  // Facial hair
  facialHair: [
    { id: 'none', name: 'None' },
    { id: 'light-beard', name: 'Light Beard' },
    { id: 'full-beard', name: 'Full Beard' },
    { id: 'mustache', name: 'Mustache' },
    { id: 'goatee', name: 'Goatee' },
    { id: 'stubble', name: 'Stubble' },
  ],

  // Clothing
  clothing: [
    { id: 'tshirt', name: 'T-Shirt' },
    { id: 'hoodie', name: 'Hoodie' },
    { id: 'jacket', name: 'Jacket' },
    { id: 'suit', name: 'Suit' },
    { id: 'sweater', name: 'Sweater' },
    { id: 'dress', name: 'Dress' },
    { id: 'casual', name: 'Casual' },
  ],

  // Clothing colors
  clothingColor: [
    { id: 'black', name: 'Black', color: '#1a1a1a' },
    { id: 'white', name: 'White', color: '#ffffff' },
    { id: 'red', name: 'Red', color: '#dc143c' },
    { id: 'blue', name: 'Blue', color: '#4169e1' },
    { id: 'green', name: 'Green', color: '#32cd32' },
    { id: 'purple', name: 'Purple', color: '#9370db' },
    { id: 'orange', name: 'Orange', color: '#ff8c00' },
    { id: 'pink', name: 'Pink', color: '#ff69b4' },
  ],
};

export interface Avatar3DCustomization {
  faceShape: string;
  hairStyle: string;
  hairColor: string;
  skinTone: string;
  eyeStyle: string;
  eyeColor: string;
  noseStyle: string;
  mouthStyle: string;
  mouthColor: string;
  accessories: string;
  facialHair: string;
  clothing: string;
  clothingColor: string;
}

export const DEFAULT_3D_AVATAR: Avatar3DCustomization = {
  faceShape: 'oval',
  hairStyle: 'long',
  hairColor: 'brown',
  skinTone: 'fair',
  eyeStyle: 'round',
  eyeColor: 'brown',
  noseStyle: 'button',
  mouthStyle: 'smile',
  mouthColor: 'pink',
  accessories: 'none',
  facialHair: 'none',
  clothing: 'tshirt',
  clothingColor: 'blue',
};

// Pre-designed character presets
export const AVATAR_PRESETS = [
  {
    id: 'preset_1',
    name: 'Alex',
    description: 'Cool & Confident',
    customization: {
      faceShape: 'square',
      hairStyle: 'short',
      hairColor: 'black',
      skinTone: 'fair',
      eyeStyle: 'round',
      eyeColor: 'blue',
      noseStyle: 'pointed',
      mouthStyle: 'smile',
      mouthColor: 'nude',
      accessories: 'sunglasses',
      facialHair: 'light-beard',
      clothing: 'hoodie',
      clothingColor: 'black',
    },
  },
  {
    id: 'preset_2',
    name: 'Luna',
    description: 'Creative & Artistic',
    customization: {
      faceShape: 'heart',
      hairStyle: 'curly',
      hairColor: 'purple',
      skinTone: 'medium',
      eyeStyle: 'almond',
      eyeColor: 'green',
      noseStyle: 'button',
      mouthStyle: 'smile',
      mouthColor: 'red',
      accessories: 'glasses',
      facialHair: 'none',
      clothing: 'dress',
      clothingColor: 'purple',
    },
  },
  {
    id: 'preset_3',
    name: 'Sky',
    description: 'Cheerful & Friendly',
    customization: {
      faceShape: 'round',
      hairStyle: 'bob',
      hairColor: 'blonde',
      skinTone: 'pale',
      eyeStyle: 'wide',
      eyeColor: 'hazel',
      noseStyle: 'round',
      mouthStyle: 'grin',
      mouthColor: 'pink',
      accessories: 'crown',
      facialHair: 'none',
      clothing: 'tshirt',
      clothingColor: 'pink',
    },
  },
  {
    id: 'preset_4',
    name: 'Jordan',
    description: 'Bold & Adventurous',
    customization: {
      faceShape: 'oval',
      hairStyle: 'afro',
      hairColor: 'orange',
      skinTone: 'dark',
      eyeStyle: 'monolid',
      eyeColor: 'brown',
      noseStyle: 'wide',
      mouthStyle: 'laughing',
      mouthColor: 'nude',
      accessories: 'none',
      facialHair: 'full-beard',
      clothing: 'jacket',
      clothingColor: 'orange',
    },
  },
];
