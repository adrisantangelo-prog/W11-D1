const Status = ({ isLoading, error }) => {
  return (
    <>
      {isLoading && (
        <div className="d-flex justify-content-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Caricamento...</span>
          </div>
        </div>
      )}
      {error && <div className="alert alert-danger my-3">{error}</div>}
    </>
  );
};

export default Status;