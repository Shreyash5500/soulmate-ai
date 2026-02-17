import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import GlassCard from './GlassCard';
import PrimaryButton from './PrimaryButton';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: (error: Error, retry: () => void) => React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class AvatarErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Avatar Error:', error, errorInfo);
  }

  retry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback?.(this.state.error!, this.retry) || (
          <DefaultErrorFallback error={this.state.error!} onRetry={this.retry} />
        )
      );
    }

    return this.props.children;
  }
}

interface DefaultErrorFallbackProps {
  error: Error;
  onRetry: () => void;
}

function DefaultErrorFallback({ error, onRetry }: DefaultErrorFallbackProps) {
  return (
    <View style={styles.container}>
      <GlassCard style={styles.card}>
        <AppText variant="h3" weight="medium" style={styles.title}>
          Something went wrong
        </AppText>
        <AppText variant="body" style={styles.message}>
          {error.message}
        </AppText>
        <PrimaryButton title="Try Again" onPress={onRetry} />
      </GlassCard>
    </View>
  );
}

/**
 * Avatar Placeholder - shown when avatar fails to load
 */
export function AvatarPlaceholder() {
  return (
    <View style={styles.placeholder}>
      <AppText variant="h3" weight="medium" style={styles.placeholderText}>
        Avatar Loading...
      </AppText>
    </View>
  );
}

/**
 * Avatar Fallback - default avatar shown when generation fails
 */
export function AvatarFallback() {
  return (
    <View style={styles.fallback}>
      <AppText variant="body" weight="medium" style={styles.fallbackText}>
        Default Avatar
      </AppText>
      <AppText variant="caption" style={styles.fallbackSubtext}>
        Avatar generation unavailable
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    padding: 20,
    width: '100%',
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  message: {
    color: '#A0A0B0',
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 12,
  },
  placeholderText: {
    color: '#A0A0B0',
    fontSize: 16,
  },
  fallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(100,100,150,0.1)',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  fallbackText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  fallbackSubtext: {
    color: '#A0A0B0',
    fontSize: 12,
  },
});

export default AvatarErrorBoundary;
