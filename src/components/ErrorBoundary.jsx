import React from 'react'

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false, error: null, errorInfo: null }
    }

    static getDerivedStateFromError(error) {
        return { hasError: true }
    }

    componentDidCatch(error, errorInfo) {
        this.setState({
            error: error,
            errorInfo: errorInfo
        })

        // Log error to console in development
        if (process.env.NODE_ENV === 'development') {
            console.error('ErrorBoundary caught an error:', error, errorInfo)
        }
    }

    handleRetry = () => {
        this.setState({ hasError: false, error: null, errorInfo: null })
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="error-container">
                    <div className="error-emoji">⚠️</div>
                    <h2 className="error-title">
                        Oops! Something went wrong
                    </h2>
                    <p className="error-message">
                        We're sorry, but something unexpected happened. This error has been logged and our team will look into it.
                    </p>

                    <div className="error-buttons">
                        <button
                            className="btn btn-primary"
                            onClick={this.handleRetry}
                        >
                            Try Again
                        </button>
                        <button
                            className="btn"
                            onClick={() => window.location.href = '/'}
                        >
                            Go Home
                        </button>
                    </div>

                    {process.env.NODE_ENV === 'development' && this.state.error && (
                        <details className="error-details">
                            <summary className="error-details-summary">
                                Error Details (Development Only)
                            </summary>
                            <pre className="error-details-pre">
                                {this.state.error && this.state.error.toString()}
                                {this.state.errorInfo.componentStack}
                            </pre>
                        </details>
                    )}
                </div>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary
