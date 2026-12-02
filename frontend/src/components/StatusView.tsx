interface StatusViewProps {
  loading?: boolean;
  error?: string | null;
  empty?: boolean;
  emptyText?: string;
  onRetry?: () => void;
}

export function StatusView({
  loading,
  error,
  empty,
  emptyText = 'No products found.',
  onRetry,
}: StatusViewProps) {
  if (loading) {
    return (
      <div className="status-view" role="status">
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-view error" role="alert">
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="btn btn-secondary" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    );
  }

  if (empty) {
    return (
      <div className="status-view">
        <p>{emptyText}</p>
      </div>
    );
  }

  return null;
}
