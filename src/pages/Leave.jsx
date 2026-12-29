
function Leave() {
  return (
    <div className="container-fluid">
      <h2 className="page-heading">Leave Management</h2>
      <div className="card p-4 mt-4">
        <h5>Leave Requests</h5>
        <p>Arun Kumar - Casual Leave</p>
        <p>Priya - Sick Leave</p>
        <button className="btn btn-success me-2">Approve</button>
        <button className="btn btn-danger">Reject</button>
      </div>
    </div>
  );
}
export default Leave;
