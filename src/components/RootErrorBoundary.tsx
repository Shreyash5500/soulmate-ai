import React, { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from './AppText';
import PrimaryButton from './PrimaryButton';

interface RootErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorCount: number;
}

interface RootErrorBoundaryProps {
  children: ReactNode;
}

/**
 * RootErrorBoundary - Global error boundary to catch all unhandled errors
 * and prevent the app from crashing unexpectedly.
 * 
 * Deployed at app root level to catch:
 * - React lifecycle errors
 * - Navigation errors
 * - Async errors (from useEffect / promise chains)
 * - Component render errors
 */
export class RootErrorBoundary extends React.Component<RootErrorBoundaryProps, RootErrorBoundaryState> {
  constructor(props: RootErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<RootErrorBoundaryState> {
    console.error('🔴 CRITICAL ERROR CAUGHT by RootErrorBoundary:', error);
    
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error details for debugging
    console.error('Error Details:', errorInfo.componentStack);
    
    // Increment error count
    this.setState((prevState) => ({
      errorCount: prevState.errorCount + 1,
    }));

    // If too many errors, show a more critical message
    if (this.state.errorCount > 5) {
      console.error('🚨 CRITICAL: Multiple errors detected. App may be in an unstable state.');
    }

    // TODO: Send error to crash reporting service (Sentry, Firebase Analytics, etc.)
    // Example:
    // if (FEATURE_FLAGS.ENABLE_CRASH_REPORTING) {
    //   reportErrorToService({
    //     error: error.toString(),
    //     stack: errorInfo.componentStack,
    //     timestamp: new Date().toISOString(),
    //   });
    // }
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  handleReload = () => {
    // Attempt to reload the app
    if (typeof window !== 'undefined' && 'location' in window) {
      window.location.reload?.();
    } else {
      // For React Native, trigger a navigation reset instead
      this.handleReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <SafeAreaView style={styles.container}>
          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.errorBox}>
              <AppText variant="h2" weight="bold" style={styles.errorTitle}>
                ⚠️ Something Went Wrong
              </AppText>

              <AppText variant="body" style={styles.errorMessage}>
                The app encountered an unexpected error and needs to recover.
              </AppText>

              {/* Error Details (Development Only) */}
              {__DEV__ && this.state.error && (
                <View style={styles.debugBox}>
                  <AppText variant="caption" weight="bold" style={styles.debugTitle}>
                    Debug Info:
                  </AppText>
                  <AppText
                    variant="caption"
                    style={styles.debugText}
                    numberOfLines={10}
                  >
                    {this.state.error.toString()}
                  </AppText>
                  <AppText variant="caption" style={styles.errorCountText}>
                    Errors encountered: {this.state.errorCount}
                  </AppText>
                </View>
              )}

              {/* Production Message */}
              {!__DEV__ && (
                <AppText variant="body" style={styles.productionMessage}>
                  Error ID: {Date.now().toString(36).toUpperCase()}
                </AppText>
              )}

              {/* Action Buttons */}
              <View style={styles.buttonContainer}>
                <PrimaryButton
                  title="Try Again"
                  onPress={this.handleReset}
                  style={styles.button}
                />
                {false && (
                  <PrimaryButton
                    title="Reload App"
                    onPress={this.handleReload}
                    style={styles.secondaryButton}
                  />
                )}
              </View>

              <AppText variant="caption" style={styles.disclamer}>
                If the problem persists, please contact support with the error ID above.
              </AppText>
            </View>
          </ScrollView>
        </SafeAreaView>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1F',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  errorBox: {
    backgroundColor: 'rgba(255, 67, 54, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 67, 54, 0.3)',
    padding: 24,
    width: '100%',
    maxWidth: 500,
  },
  errorTitle: {
    color: '#FF4336',
    marginBottom: 12,
    textAlign: 'center',
  },
  errorMessage: {
    color: '#A0A0B0',
    marginBottom: 24,
    lineHeight: 20,
    textAlign: 'center',
  },
  debugBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 200, 0, 0.3)',
  },
  debugTitle: {
    color: '#FFC800',
    marginBottom: 8,
  },
  debugText: {
    color: '#CCCCCC',
    fontFamily: 'monospace',
    lineHeight: 16,
    marginBottom: 8,
  },
  errorCountText: {
    color: '#FF6B6B',
    fontWeight: '600',
  },
  productionMessage: {
    color: '#A0A0B0',
    marginBottom: 24,
    textAlign: 'center',
    fontSize: 12,
  },
  buttonContainer: {
    flexDirection: 'column',
    // removed `gap` for RN compatibility
    marginBottom: 16,
  },
  button: {
    marginBottom: 0,
  },
  secondaryButton: {
    marginBottom: 0,
  },
  disclamer: {
    color: '#808090',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default RootErrorBoundary;