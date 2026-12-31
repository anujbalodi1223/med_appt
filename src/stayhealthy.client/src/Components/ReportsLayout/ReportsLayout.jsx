// Shows a sample report. The PDF lives in the public folder.
export default function ReportsLayout() {
  return (
    <section className="page">
      <h1>Reports</h1>
      <div className="table-wrap">
        <table>
          <thead><tr><th>No.</th><th>Doctor</th><th>Speciality</th><th>Report</th></tr></thead>
          <tbody>
            <tr>
              <td>1</td><td>Dr. Joseph Thomas</td><td>General Physician</td>
              <td className="row">
                <a className="btn btn-small" href="/patient_report.pdf" target="_blank" rel="noreferrer">View Report</a>
                <a className="btn btn-small btn-outline" href="/patient_report.pdf" download="patient_report.pdf">Download Report</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
