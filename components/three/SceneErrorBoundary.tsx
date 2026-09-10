"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class SceneErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("3D scene failed to render", error, info.componentStack);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 grid place-items-center px-6 text-center">
          <div className="glass-panel max-w-sm rounded-3xl p-6">
            <p className="text-base font-medium text-white">3D preview unavailable</p>
            <p className="mt-2 text-sm leading-6 text-white/50">
              Your build data is safe. Refresh the page or try a browser with WebGL enabled.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
