'use client';

import React from 'react';
import { Button } from '@/components/ui/button';

type ErrorBoundaryProps = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
  message?: string;
};

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error) {
    console.error('UI boundary captured error', error);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: undefined });
  };

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0c1424] p-6 text-sm text-white/80">
            <p className="text-base font-semibold text-white">
              Something glitched
            </p>
            <p>{this.state.message ?? 'Please retry loading the pulse feed.'}</p>
            <Button variant="outline" size="sm" onClick={this.handleReset}>
              Retry
            </Button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
