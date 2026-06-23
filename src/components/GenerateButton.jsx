export default function GenerateButton({ onClick, loading }) {
  return (
    <button type="button" className="generate-button" onClick={onClick} disabled={loading}>
      {loading ? '生成中...' : '買い物リストを生成'}
    </button>
  );
}
