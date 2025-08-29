document.getElementById('copyBtn').addEventListener('click', () => {
  const text = document.getElementById('myInput').value;
  navigator.clipboard.writeText(text).then(() => {
    document.getElementById('status').textContent = "Copied!";
  });
});