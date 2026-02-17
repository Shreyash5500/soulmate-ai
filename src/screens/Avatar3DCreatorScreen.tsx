// src/screens/Avatar3DCreatorScreen.tsx
// 3D Avatar Creator - Snapchat Style Avatar Customization

import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Avatar3DView from '../components/Avatar3DView';
import {
    Avatar3DCustomization,
    AVATAR_3D_OPTIONS,
    AVATAR_PRESETS,
    DEFAULT_3D_AVATAR,
} from '../data/avatars3D';
import { useAvatarStore } from '../store/avatarStore';

/*
 File Purpose:
 - Screen for creating and customizing a 3D-like avatar using simple
	 customization options. Presents presets, color choices, and a live SVG
	 preview provided by `Avatar3DView`.

 Component responsibility:
 - Manage transient UI state for the creator (local `customization`, active
	 tab, and a temporary avatar name).
 - Use `useAvatarStore` to set the selected avatar when creation completes.

 Props:
 - `navigation` (expo-router compatible navigation object) used to navigate
	 to the next step (`PersonalitySetup`) after avatar creation.

 Hooks used:
 - `useState` for local UI state.
 - `useAvatarStore` to persist the created avatar into the app's avatar store.

 Possible failure points & notes:
 - File-system or network issues are not directly handled here — avatar
	 persistence happens via the store and services.
 - `navigation.replace('PersonalitySetup', { avatarId })` assumes the
	 `PersonalitySetup` route exists and accepts `avatarId`.
*/

const { width } = Dimensions.get('window');

export default function Avatar3DCreatorScreen({ navigation }: any) {
	const setSelected = useAvatarStore((s) => s.setSelected);
	const [customization, setCustomization] = useState<Avatar3DCustomization>(DEFAULT_3D_AVATAR);
	const [customName, setCustomName] = useState('My Avatar');
	const [activeTab, setActiveTab] = useState('face');

	/**
	 * Update a single customization key. Kept minimal to avoid introducing
	 * unexpected side-effects — callers supply the new value directly.
	 */
	const handleUpdateCustomization = (key: keyof Avatar3DCustomization, value: string) => {
		setCustomization((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	/**
	 * Apply a preset: replaces the current customization and updates the name.
	 * Presets are defined in `src/data/avatars3D.ts`.
	 */
	const handlePresetSelect = (preset: typeof AVATAR_PRESETS[0]) => {
		setCustomization(preset.customization);
		setCustomName(preset.name);
	};

	/**
	 * Finalize avatar creation: construct a minimal avatar object, set it as
	 * `selected` in the avatar store, and navigate to the next onboarding step.
	 *
	 * Side effects:
	 * - Calls `setSelected` on the global avatar store.
	 * - Navigates using `navigation.replace` to avoid stacking routes.
	 */
	const handleCreateAvatar = () => {
		try {
			const avatarId = `avatar_3d_${Date.now()}`;
			const avatar = {
				id: avatarId,
				name: customName,
				customization: {
					...customization,
					avatar3D: true,
				},
				timestamp: Date.now(),
				synced: false,
			};

			setSelected(avatar as any);

			Alert.alert(
				'Success',
				`${customName} has been created!`,
				[
					{
						text: 'OK',
						onPress: () => navigation.replace('PersonalitySetup', { avatarId }),
					},
				]
			);
		} catch (error) {
			Alert.alert('Error', 'Failed to create avatar');
		}
	};

	/**
	 * Render the available options for a given option key. Keeps rendering
	 * logic localized to this screen so the `Avatar3DView` remains purely
	 * presentational.
	 */
	const renderOptions = (optionKey: string) => {
		const options = AVATAR_3D_OPTIONS[optionKey as keyof typeof AVATAR_3D_OPTIONS] as any[];
		const currentValue = customization[optionKey as keyof Avatar3DCustomization];

		if (!options) {
			return <Text style={styles.errorText}>Options not found</Text>;
		}

		return (
			<View style={styles.optionsContainer}>
				{options.map((option) => (
					<TouchableOpacity
						key={option.id}
						onPress={() => handleUpdateCustomization(optionKey as keyof Avatar3DCustomization, option.id)}
						style={[
							styles.optionButton,
							currentValue === option.id && styles.optionButtonActive,
						]}
					>
						{option.color ? (
							<View
								style={[
									styles.colorCircle,
									{ backgroundColor: option.color },
									currentValue === option.id && styles.colorCircleActive,
								]}
							/>
						) : (
							<Text style={styles.optionLabel}>{option.name}</Text>
						)}
						<Text style={styles.optionName}>{option.name}</Text>
					</TouchableOpacity>
				))}
			</View>
		);
	};

	const tabs = [
		{ id: 'face', label: 'Face', icon: 'face', options: ['faceShape', 'eyeStyle', 'eyeColor', 'noseStyle', 'skinTone'] },
		{ id: 'hair', label: 'Hair', icon: 'hair-dryer', options: ['hairStyle', 'hairColor'] },
		{ id: 'mouth', label: 'Mouth', icon: 'lips', options: ['mouthStyle', 'mouthColor'] },
		{ id: 'clothing', label: 'Clothing', icon: 'shirt', options: ['clothing', 'clothingColor'] },
		{ id: 'extras', label: 'Extras', icon: 'palette', options: ['accessories', 'facialHair'] },
	];

	const currentTab = tabs.find((t) => t.id === activeTab);

	return (
		<LinearGradient colors={['#0F0F1F', '#1a1a2e']} style={styles.container}>
			<ScrollView showsVerticalScrollIndicator={false}>
				{/* Header */}
				<TouchableOpacity
					onPress={() => navigation.goBack()}
					style={styles.backButton}
				>
					<Text style={styles.backText}>Back</Text>
				</TouchableOpacity>

				<View style={styles.headerContainer}>
					<MaterialCommunityIcons name="palette-advanced" size={32} color="#FF9500" />
					<View style={{ marginLeft: 12 }}>
						<Text style={styles.header}>Create Your Avatar</Text>
						<Text style={styles.subtitle}>Customize your appearance</Text>
					</View>
				</View>

				{/* Avatar Preview */}
				<View style={styles.previewContainer}>
					<Avatar3DView customization={customization} size={320} />
				</View>

				{/* Name Input */}
				<View style={styles.nameSection}>
					<Text style={styles.label}>Your Avatar's Name</Text>
					<View style={styles.nameInput}>
						<Text style={styles.nameText}>{customName}</Text>
					</View>
				</View>

				{/* Presets */}
				<View style={styles.presetsSection}>
					<Text style={styles.label}>Quick Presets</Text>
					<View style={styles.presetsContainer}>
						{AVATAR_PRESETS.map((preset) => (
							<TouchableOpacity
								key={preset.id}
								onPress={() => handlePresetSelect(preset)}
								style={styles.presetButton}
							>
								<Text style={styles.presetName}>{preset.name}</Text>
								<Text style={styles.presetDesc}>{preset.description}</Text>
							</TouchableOpacity>
						))}
					</View>
				</View>

				{/* Customization Tabs */}
				<View style={styles.tabsContainer}>
					{tabs.map((tab: any) => (
						<TouchableOpacity
							key={tab.id}
							onPress={() => setActiveTab(tab.id)}
							style={[
								styles.tabButton,
								activeTab === tab.id && styles.tabButtonActive,
							]}
						>
							<MaterialCommunityIcons
								name={tab.icon}
								size={18}
								color={activeTab === tab.id ? '#ffffff' : '#A0A0B0'}
								style={styles.tabIcon}
							/>
							<Text
								style={[
									styles.tabLabel,
									activeTab === tab.id && styles.tabLabelActive,
								]}
							>
								{tab.label}
							</Text>
						</TouchableOpacity>
					))}
				</View>

				{/* Options for Active Tab */}
				<View style={styles.optionsSection}>
					{currentTab?.options.map((optionKey) => (
						<View key={optionKey}>
							<Text style={styles.optionTitle}>
								{optionKey.charAt(0).toUpperCase() + optionKey.slice(1)}
							</Text>
							{renderOptions(optionKey)}
						</View>
					))}
				</View>

				{/* Create Button */}
				<TouchableOpacity
					onPress={handleCreateAvatar}
					style={styles.createButton}
				>
					<LinearGradient
						colors={['#FF9500', '#FF7200']}
						style={styles.gradient}
					>
						<Text style={styles.createButtonText}>✨ Create Avatar! ✨</Text>
					</LinearGradient>
				</TouchableOpacity>

				<View style={{ height: 20 }} />
			</ScrollView>
		</LinearGradient>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16 },
	backButton: { marginTop: 8, marginBottom: 16 },
	backText: { color: '#FF9500', fontSize: 16, fontWeight: '600' },
	headerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
	header: { fontSize: 28, fontWeight: '700', color: '#fff' },
	subtitle: { fontSize: 14, color: '#A0A0B0', marginTop: 2 },
	errorText: { color: '#ff6b6b', fontSize: 14, fontWeight: '500' },
	previewContainer: {
		alignItems: 'center',
		justifyContent: 'center',
		marginVertical: 20,
		backgroundColor: 'rgba(255, 149, 0, 0.05)',
		borderRadius: 16,
		padding: 10,
	},
	nameSection: { marginBottom: 20 },
	label: { fontSize: 14, fontWeight: '600', color: '#FF9500', marginBottom: 10 },
	nameInput: {
		backgroundColor: '#2a2a3e',
		borderRadius: 12,
		padding: 12,
		alignItems: 'center',
	},
	nameText: { color: '#fff', fontSize: 18, fontWeight: '600' },
	presetsSection: { marginBottom: 20 },
	presetsContainer: {
		flexDirection: 'row',
		// removed `gap` for RN compatibility
		flexWrap: 'wrap',
	},
	presetButton: {
		width: '47%',
		backgroundColor: '#2a2a3e',
		borderRadius: 12,
		padding: 12,
		alignItems: 'center',
		borderWidth: 2,
		borderColor: '#FF9500',
	},
	presetName: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
	presetDesc: { color: '#A0A0B0', fontSize: 12, marginTop: 4 },
	tabsContainer: {
		flexDirection: 'row',
		// removed `gap` for RN compatibility
		marginBottom: 20,
		flexWrap: 'wrap',
	},
	tabButton: {
		backgroundColor: '#2a2a3e',
		paddingHorizontal: 16,
		paddingVertical: 10,
		borderRadius: 20,
		borderWidth: 2,
		borderColor: 'transparent',
		flexDirection: 'row',
		alignItems: 'center',
		// removed `gap` for RN compatibility
	},
	tabButtonActive: {
		backgroundColor: '#FF9500',
		borderColor: '#FF7200',
	},
	tabIcon: {
		marginRight: 2,
	},
	tabLabel: { color: '#A0A0B0', fontSize: 13, fontWeight: '600' },
	tabLabelActive: { color: '#fff' },
	optionsSection: { marginBottom: 20 },
	optionTitle: {
		fontSize: 14,
		fontWeight: '600',
		color: '#FF9500',
		marginBottom: 10,
		marginTop: 12,
	},
	optionsContainer: {
		flexDirection: 'row',
		// removed `gap` for RN compatibility
		flexWrap: 'wrap',
		marginBottom: 12,
	},
	optionButton: {
		backgroundColor: '#2a2a3e',
		borderRadius: 10,
		padding: 10,
		alignItems: 'center',
		borderWidth: 2,
		borderColor: 'transparent',
		minWidth: '30%',
	},
	optionButtonActive: {
		borderColor: '#FF9500',
		backgroundColor: '#FF9500' + '22',
	},
	colorCircle: {
		width: 40,
		height: 40,
		borderRadius: 20,
		marginBottom: 6,
		borderWidth: 2,
		borderColor: '#555',
	},
	colorCircleActive: {
		borderColor: '#FFD700',
		borderWidth: 3,
	},
	optionLabel: { fontSize: 20, marginBottom: 4 },
	optionName: { color: '#A0A0B0', fontSize: 11, fontWeight: '500' },
	createButton: { marginBottom: 20 },
	gradient: {
		paddingVertical: 16,
		paddingHorizontal: 20,
		borderRadius: 12,
		alignItems: 'center',
	},
	createButtonText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
