"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  fallback: ReactNode;
};

type State = { failed: boolean };

export class LabStoryErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // The visual fallback keeps the rest of the homepage usable if WebGL or an asset fails.
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
