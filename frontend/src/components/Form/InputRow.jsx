export default function InputRow({ label, name, value, onChange, disabled }) {
  return (
    <div className="col-md-6">
      <div className="row mb-3 align-items-center">
        <label className="col-sm-4 col-form-label">{label}</label>

        <div className="col-sm-8">
          <input
            name={name}
            value={value || ""}
            onChange={onChange}
            className="form-control"
            disabled={disabled}
          />
        </div>
      </div>
    </div>
  );
}
