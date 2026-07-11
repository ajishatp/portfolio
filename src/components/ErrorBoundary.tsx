import React from 'react';

interface State { hasError: boolean; error?: Error; }

export class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          fontFamily: 'system-ui, sans-serif', background: '#f5ede3', color: '#0a1931', padding: 24
        }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>Ajisha TP</h1>
          <p style={{ color: '#3b4e6b', marginBottom: 24 }}>Something went wrong loading the portfolio.</p>
          <button
            onClick={() => window.location.reload()}
            style={{ background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 24px', fontWeight: 600, cursor: 'pointer' }}
          >
            Reload
          </button>
          {import.meta.env.DEV && (
            <pre style={{ marginTop: 24, fontSize: 11, color: '#888', maxWidth: 500, overflow: 'auto' }}>
              {this.state.error?.message}
            </pre>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
