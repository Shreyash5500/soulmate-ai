/**
 * Face Scan Avatar Generation Configuration
 * AI-powered avatar creation from camera scans
 */

export const FACE_SCAN_CONFIG = {
  task: 'GenerateAvatarFromFaceScan',
  version: '1.0',
  target_platform: 'React Native (Expo) + R3F',
  performance_mode: 'mobile_optimized',

  avatar_specification: {
    avatar_type: 'semi-realistic',
    style: 'modern_AI_companion',
    face_source: 'camera_scan',
    expression: 'neutral_friendly',
    eye_style: 'expressive_soft',
    skin_texture: 'optimized_pbr',
    hair_physics: false,
    high_poly: false,
    max_polygon_count: 25000,
    lod_levels: 2,
    blend_shapes: [
      'smile',
      'blink',
      'talk_open',
      'talk_closed',
      'surprised',
    ],
  },

  export_settings: {
    format: 'glb',
    texture_resolution: 1024,
    compress_textures: true,
    draco_compression: true,
    optimize_mesh: true,
    remove_unused_nodes: true,
  },

  compatibility: {
    r3f_ready: true,
    react_native_safe: true,
    no_browser_only_features: true,
    no_import_meta_usage: true,
  },

  app_integration_requirements: {
    must_load_with_useGLTF: true,
    must_not_block_ui_thread: true,
    must_support_dynamic_expression_switching: true,
    must_support_future_voice_sync: true,
  },

  security_and_privacy: {
    no_face_data_storage: true,
    process_locally_if_possible: true,
    delete_raw_scan_after_generation: true,
  },
};

/**
 * Face Detection & Processing Pipeline
 */
export const FACE_PROCESSING_STEPS = [
  {
    step: 1,
    name: 'Face Detection',
    description: 'Detect and locate face in camera feed',
    library: 'react-native-vision-camera + ml-kit',
  },
  {
    step: 2,
    name: 'Feature Extraction',
    description: 'Extract facial landmarks and features',
    detectedFeatures: [
      'face_contour',
      'eye_positions',
      'nose_bridge',
      'mouth_position',
      'face_rotation',
      'face_scale',
      'skin_tone',
    ],
  },
  {
    step: 3,
    name: 'Avatar Parameter Mapping',
    description: 'Map detected features to avatar customization parameters',
    mappings: {
      face_contour_to_shape: 'faceShape',
      eye_positions_to_style: 'eyeStyle',
      eye_color_detection: 'eyeColor',
      skin_tone_to_color: 'skinTone',
      face_width_to_noseStyle: 'noseStyle',
    },
  },
  {
    step: 4,
    name: '3D Model Generation',
    description: 'Generate optimized 3D avatar model using detected parameters',
    output_format: 'glb',
    optimization: {
      polygon_reduction: true,
      texture_compression: true,
      draco_enabled: true,
    },
  },
  {
    step: 5,
    name: 'Local Processing & Cleanup',
    description: 'Process locally to ensure privacy, delete raw scan data',
    privacy_measures: [
      'no_cloud_upload',
      'local_processing_only',
      'delete_raw_scan',
      'delete_intermediate_files',
      'encrypt_final_model',
    ],
  },
];

/**
 * Avatar Customization Mapping from Face Scan
 */
export const FACE_TO_AVATAR_MAPPING = {
  faceShape: {
    detection_source: 'face_contour_ratio',
    mapping: {
      'aspect_ratio_1.0_to_1.2': 'round',
      'aspect_ratio_1.2_to_1.35': 'oval',
      'aspect_ratio_below_1.0': 'square',
      'aspect_ratio_above_1.35': 'heart',
    },
  },
  eyeStyle: {
    detection_source: 'eye_landmark_positions',
    mapping: {
      'normalized_width_above_0.8': 'wide',
      'normalized_width_0.6_to_0.8': 'round',
      'eye_angle_above_15deg': 'almond',
      'eye_angle_below_5deg': 'monolid',
    },
  },
  eyeColor: {
    detection_source: 'iris_color_analysis',
    mapping: {
      'dark_rgb_below_100': 'brown',
      'blue_channel_dominant': 'blue',
      'green_channel_dominant': 'green',
      'mixed_channels': 'hazel',
    },
  },
  skinTone: {
    detection_source: 'facial_region_histogram',
    mapping: {
      'luminance_above_200': 'pale',
      'luminance_180_to_200': 'fair',
      'luminance_150_to_180': 'medium',
      'luminance_120_to_150': 'tan',
      'luminance_below_120': 'dark',
    },
  },
  noseStyle: {
    detection_source: 'nose_bridge_width_ratio',
    mapping: {
      'width_ratio_below_0.3': 'pointed',
      'width_ratio_0.3_to_0.4': 'button',
      'width_ratio_0.4_to_0.5': 'round',
      'width_ratio_above_0.5': 'wide',
    },
  },
  mouthStyle: {
    detection_source: 'mouth_state_neutral',
    default: 'smile',
    notes: 'Can be changed by user, detected state is baseline',
  },
  hairStyle: {
    detection_source: 'hair_region_analysis',
    fallback: 'long',
    notes: 'Hair style is user-customizable, detection provides suggestion based on video frame',
  },
  hairColor: {
    detection_source: 'hair_region_histogram',
    mapping: {
      'dominant_rgb_1a1a1a': 'black',
      'dominant_rgb_8b6f47': 'brown',
      'dominant_rgb_ffd700': 'blonde',
      'dominant_rgb_dc143c': 'red',
    },
  },
};

/**
 * Face Scan UI/UX Flow
 */
export const FACE_SCAN_FLOW = {
  screens: [
    {
      name: 'FaceScanGuidance',
      description: 'Instructions for optimal face scanning',
      requirements: [
        'Good lighting (natural or bright)',
        'Face centered in frame',
        'About 30cm-60cm distance',
        'No glasses or obstructions',
        'Neutral face expression',
      ],
    },
    {
      name: 'FaceScanCamera',
      description: 'Live camera feed with detection overlay',
      features: [
        'Real-time face detection',
        'Avatar preview (updates as detected)',
        'Capture button when aligned',
        'Multiple scan option for best result',
      ],
    },
    {
      name: 'FaceScanProcessing',
      description: 'Processing detected face into avatar',
      steps: [
        'Detecting face...',
        'Extracting features...',
        'Generating avatar...',
        'Finalizing model...',
      ],
    },
    {
      name: 'FaceScanReview',
      description: 'Review generated avatar and customize',
      actions: [
        'View 3D avatar in detail',
        'Compare with original scan',
        'Fine-tune customization',
        'Accept and create',
        'Retake scan',
      ],
    },
  ],
};
