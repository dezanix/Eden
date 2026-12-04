import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error): State {
    let display = error.message || "Something unexpected happened in your garden.";
    try {
      const parsed = JSON.parse(error.message);
      if (parsed?.error) {
        display = parsed.error;
      }
    } catch {
      // Plain error string
    }
    return { hasError: true, message: display };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("EDEN boundary caught error:", error, info);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-forest-950 px-6 text-forest-100">
        <div className="glass-dark max-w-md rounded-3xl p-8 text-center">
          <p className="eyebrow text-emerald-200/70">EDEN</p>
          <h2 className="mt-3 font-display text-3xl text-forest-50">The garden paused</h2>
          <p className="mt-3 font-serif text-base text-forest-100/75">{this.state.message}</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: "" })}
            className="mt-6 rounded-full bg-emerald-700 px-6 py-2.5 text-sm text-white transition hover:bg-emerald-600"
          >
            Return to Garden
          </button>
        </div>
      </div>
    );
  }
}
