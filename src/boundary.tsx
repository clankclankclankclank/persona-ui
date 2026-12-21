import { Component, type ReactNode } from "react";

/** Keeps one broken demo from blanking the whole site. */
export class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <p className="broken">This demo didn't load. A browser extension that blocks content can cause this.</p> : this.props.children;
  }
}
